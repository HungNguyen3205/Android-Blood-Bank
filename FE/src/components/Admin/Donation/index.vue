<template>
  <div class="container py-4">
    <div class="mb-4">
      <h3 class="fw-bold text-dark"><i class="fas fa-heartbeat text-danger me-2"></i>Quản Lý Đăng Ký Hiến Máu</h3>
      <p class="text-muted">Xem, phê duyệt, hoàn thành hoặc hủy bỏ lịch hẹn hiến máu từ các donor</p>
    </div>

    <!-- Table -->
    <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th>
              <th>Người đăng ký</th>
              <th>Số điện thoại</th>
              <th>Nhóm máu</th>
              <th>Ngày hẹn hiến</th>
              <th>Thể tích (mL)</th>
              <th>Ghi chú</th>
              <th>Trạng thái</th>
              <th class="text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in donations" :key="d.id">
              <td>#DON-{{ d.id }}</td>
              <td><span class="fw-bold text-dark">{{ d.user ? d.user.name : 'N/A' }}</span></td>
              <td>{{ d.user ? d.user.phone : 'N/A' }}</td>
              <td><span class="badge bg-danger fs-6">{{ d.user ? d.user.blood_group : 'N/A' }}</span></td>
              <td>{{ formatDate(d.donation_date) }}</td>
              <td>{{ d.volume }} mL</td>
              <td>{{ d.notes || '-' }}</td>
              <td>
                <span :class="getStatusClass(d.status)" class="badge px-3 py-2 rounded-pill fw-semibold text-white">
                  {{ getStatusLabel(d.status) }}
                </span>
              </td>
              <td class="text-center">
                <div class="d-flex justify-content-center gap-1" v-if="d.status === 'pending' || d.status === 'approved'">
                  <!-- If pending, admin can approve or cancel -->
                  <button v-if="d.status === 'pending'" class="btn btn-primary btn-sm px-2.5 py-1" @click="updateStatus(d.id, 'approved')">
                    Duyệt
                  </button>
                  <!-- If approved, admin can mark as completed -->
                  <button v-if="d.status === 'approved'" class="btn btn-success btn-sm px-2.5 py-1" @click="updateStatus(d.id, 'completed')">
                    Hoàn thành
                  </button>
                  <button class="btn btn-danger btn-sm px-2.5 py-1" @click="updateStatus(d.id, 'cancelled')">
                    Hủy bỏ
                  </button>
                </div>
                <div v-else>
                  <span class="text-muted small">-</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import baseRequestAdmin from "../../../core/baseRequestAdmin.js";

export default {
  name: "AdminDonation",
  data() {
    return {
      donations: []
    };
  },
  mounted() {
    this.fetchDonations();
  },
  methods: {
    fetchDonations() {
      baseRequestAdmin.get("donations/data")
        .then(res => {
          if (res.data.status) {
            this.donations = res.data.data;
          }
        })
        .catch(() => {
          this.$toast.error("Không thể tải danh sách đăng ký hiến máu");
        });
    },
    updateStatus(id, status) {
      baseRequestAdmin.post("donations/update-status", { id, status })
        .then(res => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.fetchDonations();
          }
        })
        .catch(() => {
          this.$toast.error("Lỗi cập nhật trạng thái");
        });
    },
    formatDate(date) {
      try {
        if (!date) return '-';
        const d = new Date(date);
        if (isNaN(d.getTime())) return date;
        const pad = (n) => (n < 10 ? '0' + n : '' + n);
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
      } catch (e) {
        return date;
      }
    },
    getStatusClass(status) {
      switch(status) {
        case 'pending': return 'bg-warning text-dark';
        case 'approved': return 'bg-primary';
        case 'completed': return 'bg-success';
        case 'cancelled': return 'bg-danger';
        default: return 'bg-secondary';
      }
    },
    getStatusLabel(status) {
      switch(status) {
        case 'pending': return 'Đang chờ duyệt';
        case 'approved': return 'Đã duyệt';
        case 'completed': return 'Đã hoàn thành';
        case 'cancelled': return 'Đã hủy bỏ';
        default: return status;
      }
    }
  }
};
</script>

<style scoped></style>
