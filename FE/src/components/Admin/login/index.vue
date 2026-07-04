<template>
  <div class="login-wrapper py-5" style="background: linear-gradient(135deg, #1e1e24 0%, #a71d2a 100%); min-height: 100vh; display: flex; align-items: center;">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-4">
          <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div class="bg-danger text-white text-center py-4 px-3">
              <h3 class="mb-1 fw-bold">RedLife Admin</h3>
              <p class="mb-0 text-white-50 fs-6">Đăng nhập cổng quản trị viên</p>
            </div>
            <div class="card-body p-4 p-md-5">
              <form @submit.prevent="DangNhap">
                <div class="mb-3">
                  <label class="form-label fw-semibold text-secondary">Tên đăng nhập / Email</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light border-0"><i class="fas fa-user-shield text-danger"></i></span>
                    <input type="text" class="form-control bg-light border-0 py-2.5" placeholder="Nhập admin username" v-model="user.username" required />
                  </div>
                </div>
                <div class="mb-4">
                  <label class="form-label fw-semibold text-secondary">Mật khẩu</label>
                  <div class="input-group">
                    <span class="input-group-text bg-light border-0"><i class="fas fa-lock text-danger"></i></span>
                    <input :type="showPassword ? 'text' : 'password'" class="form-control bg-light border-0 py-2.5 border-end-0" placeholder="Nhập mật khẩu" v-model="user.password" required />
                    <span class="input-group-text bg-light border-0 cursor-pointer" @click="showPassword = !showPassword">
                      <i class="fas" :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"></i>
                    </span>
                  </div>
                </div>
                <div class="d-grid mb-2">
                  <button type="submit" class="btn btn-danger py-2.5 fw-bold rounded-3 shadow">
                    <i class="fas fa-sign-in-alt me-2"></i>Đăng nhập hệ thống
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import baseRequestAdmin from "../../../core/baseRequestAdmin.js";
export default {
  name: "AdminLogin",
  data() {
    return {
      user: {
        username: "",
        password: "",
      },
      showPassword: false,
    };
  },
  methods: {
    DangNhap() {
      baseRequestAdmin
        .post("admin/login", this.user)
        .then((res) => {
          if (res.data.status) {
            this.$toast.success(res.data.message);
            localStorage.setItem("token_admin", res.data.token);
            this.$router.push("/admin/dashboard");
          } else {
            this.$toast.error(res.data.message);
          }
        })
        .catch((err) => {
          const msg = err.response && err.response.data && err.response.data.message 
              ? err.response.data.message 
              : 'Sai thông tin đăng nhập quản trị';
          this.$toast.error(msg);
        });
    },
  },
};
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
.form-control:focus {
  box-shadow: none;
  background-color: #fff !important;
  border: 1px solid #dc3545 !important;
}
</style>
