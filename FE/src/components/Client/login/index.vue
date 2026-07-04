<template>
    <div class="login-wrapper py-5" style="background: linear-gradient(135deg, #fff5f5 0%, #ffe3e3 100%); min-height: calc(100vh - 120px);">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-6 col-lg-5">
                    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
                        <div class="bg-danger text-white text-center py-4 px-3 position-relative">
                            <h3 class="mb-1 fw-bold">Đăng nhập</h3>
                            <p class="mb-0 text-white-50 fs-6">Đăng nhập để đăng ký hiến máu hoặc nhận máu</p>
                        </div>
                        <div class="card-body p-4 p-md-5">
                            <form @submit.prevent="DangNhap">
                                <div class="mb-3">
                                    <label class="form-label fw-semibold text-secondary">Tên đăng nhập hoặc Email</label>
                                    <div class="input-group">
                                        <span class="input-group-text bg-light border-0"><i class="fas fa-user text-danger"></i></span>
                                        <input type="text" class="form-control bg-light border-0 py-2.5" placeholder="Nhập username hoặc email" v-model="user.username" required />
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
                                <div class="d-grid mb-4">
                                    <button type="submit" class="btn btn-danger py-2.5 fw-bold rounded-3 shadow">
                                        <i class="fas fa-sign-in-alt me-2"></i>Đăng nhập
                                    </button>
                                </div>
                                <div class="text-center">
                                    <p class="text-muted mb-0">Chưa có tài khoản? 
                                        <router-link to="/dang-ky" class="text-danger fw-bold text-decoration-none">Đăng ký ngay</router-link>
                                    </p>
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
import baseRequestBenhNhan from '../../../core/baseRequestBenhNhan';
export default {
    name: 'UserLogin',
    data() {
        return {
            user: {
                username: '',
                password: ''
            },
            showPassword: false,    
        }
    },
    methods: {
        DangNhap() {
            baseRequestBenhNhan.post('user/login', this.user)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        localStorage.setItem('token_benh_nhan', res.data.token);
                        localStorage.setItem('ho_ten_benh_nhan', res.data.data.name);
                        this.$router.push('/');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Sai tài khoản hoặc mật khẩu';
                    this.$toast.error(msg);
                });
        }
    }
}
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
