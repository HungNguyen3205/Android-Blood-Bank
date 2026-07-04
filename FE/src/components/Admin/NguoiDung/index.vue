<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-bold text-dark"><i class="fas fa-users-cog text-danger me-2"></i>Quản Lý Người Dùng</h3>
        <p class="text-muted mb-0">Quản lý tài khoản người hiến máu và người nhận máu</p>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>ID</th>
              <th>Tên đăng nhập</th>
              <th>Họ và Tên</th>
              <th>Số điện thoại</th>
              <th>Nhóm máu</th>
              <th>Thông tin y tế</th>
              <th>Trạng thái</th>
              <th class="text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td>#USR-{{ u.id }}</td>
              <td>{{ u.username }}</td>
              <td>
                <span class="fw-bold">{{ u.name }}</span><br>
                <small class="text-muted">{{ u.email }}</small>
              </td>
              <td>{{ u.phone }}</td>
              <td><span class="badge bg-danger fs-6">{{ u.blood_group }}</span></td>
              <td>
                <small class="d-block"><strong>Địa chỉ:</strong> {{ u.address }}</small>
                <small class="text-secondary"><strong>Tuổi:</strong> {{ u.age }} | <strong>Cân nặng:</strong> {{ u.weight }}kg | <strong>Sức khỏe:</strong> {{ u.health_status }}</small>
              </td>
              <td>
                <span :class="u.status === 1 ? 'bg-success' : 'bg-danger'" class="badge px-2.5 py-1.5 rounded-pill text-white fw-semibold">
                  {{ u.status === 1 ? 'Hoạt động' : 'Đã khóa' }}
                </span>
              </td>
              <td class="text-center">
                <div class="d-flex justify-content-center gap-2">
                  <button class="btn btn-outline-primary btn-sm" @click="openEditModal(u)">
                    <i class="fas fa-edit"></i> Sửa
                  </button>
                  <button :class="u.status === 1 ? 'btn-outline-danger' : 'btn-outline-success'" class="btn btn-sm" @click="toggleStatus(u.id)">
                    <i :class="u.status === 1 ? 'fa-lock' : 'fa-lock-open'" class="fas"></i> {{ u.status === 1 ? 'Khóa' : 'Mở khóa' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Edit Modal (Bootstrap style overlay) -->
    <div v-if="showModal" class="modal fade show d-block" style="background: rgba(0,0,0,0.5);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title fw-bold"><i class="fas fa-user-edit me-2"></i>Cập nhật thông tin thành viên</h5>
            <button type="button" class="btn-close btn-close-white" @click="showModal = false"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="updateUser">
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label fw-bold text-secondary">Họ và Tên</label>
                  <input type="text" class="form-control" v-model="editForm.name" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold text-secondary">Số Điện Thoại</label>
                  <input type="text" class="form-control" v-model="editForm.phone" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold text-secondary">Nhóm máu</label>
                  <select class="form-select" v-model="editForm.blood_group" required>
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
                <div class="col-12">
                  <label class="form-label fw-bold text-secondary">Địa Chỉ</label>
                  <input type="text" class="form-control" v-model="editForm.address" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold text-secondary">Tuổi</label>
                  <input type="number" class="form-control" v-model="editForm.age" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold text-secondary">Cân nặng (kg)</label>
                  <input type="number" class="form-control" v-model="editForm.weight" required>
                </div>
                <div class="col-12">
                  <label class="form-label fw-bold text-secondary">Tình trạng sức khỏe</label>
                  <textarea class="form-control" rows="2" v-model="editForm.health_status"></textarea>
                </div>
                <div class="col-12 text-end mt-4">
                  <button type="button" class="btn btn-secondary me-2" @click="showModal = false">Đóng</button>
                  <button type="submit" class="btn btn-danger">Lưu thay đổi</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import baseRequestAdmin from "../../../core/baseRequestAdmin.js";

export default {
  name: "NguoiDung",
  data() {
    return {
      users: [],
      showModal: false,
      editForm: {
        id: null,
        name: '',
        phone: '',
        address: '',
        blood_group: '',
        age: null,
        weight: null,
        health_status: ''
      }
    };
  },
  mounted() {
    this.fetchUsers();
  },
  methods: {
    fetchUsers() {
      baseRequestAdmin.get("users/data")
        .then(res => {
          if (res.data.status) {
            this.users = res.data.data;
          }
        })
        .catch(() => {
          this.$toast.error("Không thể tải danh sách người dùng");
        });
    },
    toggleStatus(id) {
      baseRequestAdmin.post("users/change-status", { id })
        .then(res => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.fetchUsers();
          }
        })
        .catch(() => {
          this.$toast.error("Lỗi thay đổi trạng thái");
        });
    },
    openEditModal(u) {
      this.editForm = { ...u };
      this.showModal = true;
    },
    updateUser() {
      baseRequestAdmin.post("users/update", this.editForm)
        .then(res => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            this.showModal = false;
            this.fetchUsers();
          }
        })
        .catch(() => {
          this.$toast.error("Lỗi khi cập nhật");
        });
    }
  }
};
</script>

<style scoped>
.modal.show {
  display: block;
}
.form-control:focus, .form-select:focus {
  box-shadow: none;
  border-color: #dc3545;
}
</style>
