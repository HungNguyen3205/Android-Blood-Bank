<template>
  <div class="container py-4">
    <div class="mb-4">
      <h3 class="fw-bold text-dark"><i class="fas fa-droplet text-danger me-2"></i>Quản Lý Kho Dự Trữ Máu</h3>
      <p class="text-muted">Xem trực tiếp và điều chỉnh thủ công thể tích máu dự trữ trong ngân hàng máu</p>
    </div>

    <div class="row g-4">
      <!-- Edit form -->
      <div class="col-lg-4">
        <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
          <h5 class="fw-bold mb-3 text-dark"><i class="fas fa-edit text-danger me-2"></i>Điều chỉnh kho</h5>
          <form @submit.prevent="saveStock">
            <div class="mb-3">
              <label class="form-label fw-bold text-secondary">Nhóm máu</label>
              <select class="form-select" v-model="form.blood_group" required>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
            <div class="mb-4">
              <label class="form-label fw-bold text-secondary">Dung tích mới (mL)</label>
              <input type="number" class="form-control" v-model="form.volume" required min="0" placeholder="Nhập thể tích khả dụng..." />
            </div>
            <div class="d-grid">
              <button type="submit" class="btn btn-danger py-2 fw-bold shadow-sm">
                <i class="fas fa-save me-2"></i>Cập nhật thể tích
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Current list -->
      <div class="col-lg-8">
        <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
          <h5 class="fw-bold mb-4 text-dark"><i class="fas fa-clipboard-list text-danger me-2"></i>Trạng thái kho hiện tại</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle">
              <thead class="table-light">
                <tr>
                  <th>Mã số</th>
                  <th>Nhóm Máu</th>
                  <th>Thể tích hiện tại</th>
                  <th>Cập nhật gần nhất</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="s in stock" :key="s.id">
                  <td>#STK-{{ s.id }}</td>
                  <td><span class="badge bg-danger px-3 py-2 fs-6">{{ s.blood_group }}</span></td>
                  <td class="fw-bold text-secondary">{{ s.volume.toLocaleString() }} mL</td>
                  <td>{{ formatDateTime(s.updatedAt) }}</td>
                  <td>
                    <button class="btn btn-outline-danger btn-sm" @click="editStock(s)">
                      <i class="fas fa-pencil-alt"></i> Chọn
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import baseRequestAdmin from "../../../core/baseRequestAdmin.js";

export default {
  name: "BloodStockManagement",
  data() {
    return {
      stock: [],
      form: {
        blood_group: 'O+',
        volume: 0
      }
    };
  },
  mounted() {
    this.fetchStock();
  },
  methods: {
    fetchStock() {
      baseRequestAdmin.get("stock/data")
        .then(res => {
          if (res.data.status) {
            this.stock = res.data.data;
          }
        })
        .catch(() => {
          this.$toast.error("Không thể tải danh sách tồn kho");
        });
    },
    editStock(s) {
      this.form.blood_group = s.blood_group;
      this.form.volume = s.volume;
    },
    saveStock() {
      baseRequestAdmin.post("stock/update", this.form)
        .then(res => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.fetchStock();
          }
        })
        .catch(() => {
          this.$toast.error("Lỗi cập nhật thể tích kho");
        });
    },
    formatDateTime(dateStr) {
      try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        const pad = (n) => (n < 10 ? '0' + n : '' + n);
        return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
      } catch (e) {
        return dateStr;
      }
    }
  }
};
</script>

<style scoped>
.form-control:focus, .form-select:focus {
  box-shadow: none;
  border-color: #dc3545;
}
</style>
