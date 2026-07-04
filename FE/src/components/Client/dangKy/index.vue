<template>
    <div class="login-wrapper py-5" style="background: linear-gradient(135deg, #fff5f5 0%, #ffe3e3 100%); min-height: 100vh;">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
                        <div class="bg-danger text-white text-center py-4 px-3">
                            <h3 class="mb-1 fw-bold">Đăng ký tài khoản</h3>
                            <p class="mb-0 text-white-50 fs-6">Đăng ký để trở thành người hiến máu hoặc gửi yêu cầu nhận máu</p>
                        </div>
                        <div class="card-body p-4 p-md-5">
                            <form @submit.prevent="DangKy">
                                <div class="row">
                                    <h5 class="text-danger border-bottom pb-2 mb-3 fw-bold"><i class="fas fa-key me-2"></i>Thông tin tài khoản</h5>
                                    
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Tên đăng nhập (Username)</label>
                                        <input type="text" class="form-control bg-light border-0 py-2" v-model="dangKyForm.username" required />
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Email</label>
                                        <input type="email" class="form-control bg-light border-0 py-2" v-model="dangKyForm.email" required />
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Mật khẩu</label>
                                        <input type="password" class="form-control bg-light border-0 py-2" v-model="dangKyForm.password" required />
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Nhập lại mật khẩu</label>
                                        <input type="password" class="form-control bg-light border-0 py-2" v-model="dangKyForm.re_password" required />
                                    </div>

                                    <h5 class="text-danger border-bottom pb-2 mt-4 mb-3 fw-bold"><i class="fas fa-address-card me-2"></i>Thông tin cá nhân</h5>

                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Họ và tên</label>
                                        <input type="text" class="form-control bg-light border-0 py-2" v-model="dangKyForm.name" required />
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Số điện thoại</label>
                                        <input type="text" class="form-control bg-light border-0 py-2" v-model="dangKyForm.phone" required />
                                    </div>
                                    <div class="col-12 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Địa chỉ thường trú</label>
                                        <input type="text" class="form-control bg-light border-0 py-2" v-model="dangKyForm.address" required placeholder="Nhập số nhà, tên đường, quận/huyện, thành phố" />
                                    </div>

                                    <h5 class="text-danger border-bottom pb-2 mt-4 mb-3 fw-bold"><i class="fas fa-file-medical me-2"></i>Thông tin y tế</h5>

                                    <div class="col-md-4 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Nhóm máu</label>
                                        <select class="form-select bg-light border-0 py-2" v-model="dangKyForm.blood_group" required>
                                            <option value="">Chọn nhóm máu</option>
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
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Tuổi</label>
                                        <input type="number" class="form-control bg-light border-0 py-2" v-model="dangKyForm.age" required min="18" max="65" />
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Giới tính</label>
                                        <select class="form-select bg-light border-0 py-2" v-model="dangKyForm.gender" required>
                                            <option value="">Chọn giới tính</option>
                                            <option value="Nam">Nam</option>
                                            <option value="Nữ">Nữ</option>
                                        </select>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Cân nặng (kg)</label>
                                        <input type="number" class="form-control bg-light border-0 py-2" v-model="dangKyForm.weight" required min="45" />
                                    </div>
                                    <div class="col-md-8 mb-3">
                                        <label class="form-label fw-semibold text-secondary">Tình trạng sức khỏe / Bệnh sử (nếu có)</label>
                                        <input type="text" class="form-control bg-light border-0 py-2" v-model="dangKyForm.health_status" placeholder="Khỏe mạnh, không mắc bệnh truyền nhiễm..." />
                                    </div>
                                </div>

                                <div class="d-grid mt-4 mb-3">
                                    <button type="submit" class="btn btn-danger py-2.5 fw-bold rounded-3 shadow">
                                        <i class="fas fa-user-plus me-2"></i>Đăng ký tài khoản
                                    </button>
                                </div>
                                <div class="text-center">
                                    <p class="text-muted mb-0">Đã có tài khoản? 
                                        <router-link to="/login" class="text-danger fw-bold text-decoration-none">Đăng nhập</router-link>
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
    name: 'UserRegister',
    data() {
        return {
            dangKyForm: {
                username: '',
                email: '',
                password: '',
                re_password: '',
                name: '',
                phone: '',
                address: '',
                blood_group: '',
                age: null,
                gender: '',
                weight: null,
                health_status: 'Khỏe mạnh'
            }
        }
    },
    methods: {
        DangKy() {
            if (this.dangKyForm.password !== this.dangKyForm.re_password) {
                this.$toast.error('Mật khẩu nhập lại không khớp!');
                return;
            }

            baseRequestBenhNhan.post('user/register', this.dangKyForm)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.$router.push('/login');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Lỗi trong quá trình đăng ký';
                    this.$toast.error(msg);
                });
        }
    }
}
</script>

<style scoped>
.form-control:focus, .form-select:focus {
    box-shadow: none;
    background-color: #fff !important;
    border: 1px solid #dc3545 !important;
}
</style>
