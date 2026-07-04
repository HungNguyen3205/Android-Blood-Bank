<template>
    <div class="container py-4">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm border-0 rounded-3">
                    <div class="card-body">
                        <!-- Tab Navigation -->
                        <ul class="nav nav-tabs nav-fill mb-4" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#profile-tab"
                                    type="button" role="tab" aria-selected="true">
                                    <i class="fas fa-user-shield me-2"></i>Thông Tin Cá Nhân
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#update-tab" type="button"
                                    role="tab" aria-selected="false">
                                    <i class="fas fa-edit me-2"></i>Cập Nhật Thông Tin
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#password-tab"
                                    type="button" role="tab" aria-selected="false">
                                    <i class="fas fa-key me-2"></i>Đổi Mật Khẩu
                                </button>
                            </li>
                        </ul>

                        <!-- Tab Content -->
                        <div class="tab-content">
                            <!-- View profile -->
                            <div class="tab-pane fade show active" id="profile-tab" role="tabpanel">
                                <div class="row justify-content-center">
                                    <div class="col-lg-8">
                                        <div class="card border-0 shadow-sm rounded-3">
                                            <div class="card-header bg-danger text-white py-3">
                                                <h5 class="mb-0 fw-bold">
                                                    <i class="fas fa-id-badge me-2"></i>Hồ sơ Quản trị viên
                                                </h5>
                                            </div>
                                            <div class="card-body p-4">
                                                <div class="row g-4">
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-user text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Họ và Tên</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.name }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-envelope text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Email liên hệ</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.email }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-user-tag text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Quyền hạn</h6>
                                                                <p class="mb-0 fw-bold text-uppercase text-danger">{{ profile.role }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-info-circle text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Trạng thái tài khoản</h6>
                                                                <p class="mb-0 fw-bold text-success">Hoạt động</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Update Profile -->
                            <div class="tab-pane fade" id="update-tab" role="tabpanel">
                                <div class="row justify-content-center">
                                    <div class="col-lg-8">
                                        <div class="card border-0 shadow-sm rounded-3">
                                            <div class="card-header bg-danger text-white py-3">
                                                <h5 class="mb-0 fw-bold">
                                                    <i class="fas fa-user-edit me-2"></i>Cập nhật thông tin liên hệ
                                                </h5>
                                            </div>
                                            <div class="card-body p-4">
                                                <form @submit.prevent="updateProfile">
                                                    <div class="row g-3">
                                                        <div class="col-md-6">
                                                            <label class="form-label fw-bold text-secondary">Họ và Tên</label>
                                                            <input type="text" class="form-control" v-model="update_profile.name" required>
                                                        </div>
                                                        <div class="col-md-6">
                                                            <label class="form-label fw-bold text-secondary">Email</label>
                                                            <input type="email" class="form-control" v-model="update_profile.email" required>
                                                        </div>
                                                        <div class="col-12 text-center mt-4">
                                                            <button type="submit" class="btn btn-danger btn-lg px-5 fw-bold shadow-sm">
                                                                <i class="fas fa-save me-2"></i>Lưu thay đổi
                                                            </button>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Change Password -->
                            <div class="tab-pane fade" id="password-tab" role="tabpanel">
                                <div class="row justify-content-center">
                                    <div class="col-lg-6">
                                        <div class="card border-0 shadow-sm rounded-3">
                                            <div class="card-header bg-warning text-dark py-3">
                                                <h5 class="mb-0 fw-bold text-white">
                                                    <i class="fas fa-key me-2"></i>Thay Đổi Mật Khẩu
                                                </h5>
                                            </div>
                                            <div class="card-body p-4">
                                                <form @submit.prevent="updatePassword">
                                                    <div class="mb-3">
                                                        <label class="form-label fw-semibold text-secondary">Mật Khẩu Hiện Tại <span class="text-danger">*</span></label>
                                                        <input type="password" class="form-control" v-model="update_password_profile.old_password" required placeholder="Nhập mật khẩu hiện tại">
                                                    </div>
                                                    <div class="mb-3">
                                                        <label class="form-label fw-semibold text-secondary">Mật Khẩu Mới <span class="text-danger">*</span></label>
                                                        <input type="password" class="form-control" v-model="update_password_profile.new_password" required placeholder="Nhập mật khẩu mới">
                                                    </div>
                                                    <div class="mb-4">
                                                        <label class="form-label fw-semibold text-secondary">Xác Nhận Mật Khẩu Mới <span class="text-danger">*</span></label>
                                                        <input type="password" class="form-control" v-model="update_password_profile.re_newpassword" required placeholder="Nhập lại mật khẩu mới">
                                                    </div>
                                                    <div class="text-end">
                                                        <button type="submit" class="btn btn-warning fw-bold text-white shadow-sm">
                                                            <i class="fas fa-lock me-2"></i>Xác nhận đổi mật khẩu
                                                        </button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import baseRequestAdmin from '../../../core/baseRequestAdmin';

export default {
    data() {
        return {
            profile: {},
            update_profile: {},
            update_password_profile: {
                old_password: '',
                new_password: '',
                re_newpassword: ''
            }
        }
    },
    mounted() {
        this.loadProfile();
    },
    methods: {
        loadProfile() {
            baseRequestAdmin.get('profile/data')
                .then(res => {
                    if (res.data.status) {
                        this.profile = res.data.data;
                        this.update_profile = { ...res.data.data };
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(() => {
                    this.$toast.error('Không thể tải thông tin cá nhân admin');
                });
        },
        updateProfile() {
            baseRequestAdmin.post('profile/update', this.update_profile)
                .then(res => {
                    if (res.data.status) {
                        this.loadProfile();
                        this.$toast.success(res.data.message);
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(() => {
                    this.$toast.error('Không thể cập nhật hồ sơ');
                });
        },
        updatePassword() {
            if (this.update_password_profile.new_password !== this.update_password_profile.re_newpassword) {
                this.$toast.error('Mật khẩu mới không khớp!');
                return;
            }
            baseRequestAdmin.post('profile/change-password', {
                old_password: this.update_password_profile.old_password,
                new_password: this.update_password_profile.new_password
            })
                .then(res => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.update_password_profile = {
                            old_password: '',
                            new_password: '',
                            re_newpassword: ''
                        };
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const msg = err.response && err.response.data && err.response.data.message
                        ? err.response.data.message
                        : 'Không thể đổi mật khẩu';
                    this.$toast.error(msg);
                });
        }
    }
}
</script>

<style scoped>
.form-control:focus {
    box-shadow: none;
    border-color: #dc3545;
}
.shadow-xs {
    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}
</style>
