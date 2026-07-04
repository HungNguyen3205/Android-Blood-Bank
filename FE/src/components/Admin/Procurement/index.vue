<template>
  <div class="container py-4">
    <div class="mb-4">
      <h3 class="fw-bold text-dark"><i class="fas fa-hand-holding-medical text-danger me-2"></i>Quản Lý Yêu Cầu Nhận Máu</h3>
      <p class="text-muted">Kiểm duyệt các yêu cầu nhận máu khẩn cấp từ người bệnh hoặc bệnh viện</p>
    </div>

    <!-- Table -->
    <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th>
              <th>Người nhận</th>
              <th>Số điện thoại</th>
              <th>Nhóm máu cần</th>
              <th>Thể tích (mL)</th>
              <th>Ngày cần máu</th>
              <th>Chỉ định của bác sĩ</th>
              <th>Trạng thái</th>
              <th class="text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in procurements" :key="p.id">
              <td>#REQ-{{ p.id }}</td>
              <td><span class="fw-bold text-dark">{{ p.user ? p.user.name : 'N/A' }}</span></td>
              <td>{{ p.user ? p.user.phone : 'N/A' }}</td>
              <td><span class="badge bg-danger fs-6">{{ p.blood_group }}</span></td>
              <td class="fw-bold text-secondary">{{ p.volume_needed }} mL</td>
              <td>{{ formatDate(p.date_needed) }}</td>
              <td>{{ p.doctor_note }}</td>
              <td>
                <span :class="getStatusClass(p.status)" class="badge px-3 py-2 rounded-pill fw-semibold text-white">
                  {{ getStatusLabel(p.status) }}
                </span>
              </td>
              <td class="text-center">
                <div class="d-flex justify-content-center gap-1" v-if="p.status === 'pending' || p.status === 'approved'">
                  <!-- Approve -->
                  <button v-if="p.status === 'pending'" class="btn btn-primary btn-sm px-2.5 py-1" @click="updateStatus(p.id, 'approved')">
                    Duyệt
                  </button>
                  <!-- Complete (Fulfill) -->
                  <button v-if="p.status === 'approved'" class="btn btn-success btn-sm px-2.5 py-1" @click="updateStatus(p.id, 'completed')">
                    Cấp máu
                  </button>
                  <button class="btn btn-danger btn-sm px-2.5 py-1" @click="updateStatus(p.id, 'cancelled')">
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
  name: "AdminProcurement",
  data() {
    return {
      procurements: []
    };
  },
  mounted() {
    this.fetchProcurements();
  },
  methods: {
    fetchProcurements() {
      baseRequestAdmin.get("procurements/data")
        .then(res => {
          if (res.data.status) {
            this.procurements = res.data.data;
          }
        })
        .catch(() => {
          this.$toast.error("Không thể tải danh sách yêu cầu nhận máu");
        });
    },
    updateStatus(id, status) {
      baseRequestAdmin.post("procurements/update-status", { id, status })
        .then(res => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.fetchProcurements();
          } else {
            this.$toast.error(res.data.message);
          }
        })
        .catch((err) => {
          const msg = err.response && err.response.data && err.response.data.message
            ? err.response.data.message
            : "Lỗi cập nhật yêu cầu";
          this.$toast.error(msg);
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
        case 'completed': return 'Đã cấp máu';
        case 'cancelled': return 'Đã hủy bỏ';
        default: return status;
      }
    }
  }
};
</script>

<style scoped></style>
