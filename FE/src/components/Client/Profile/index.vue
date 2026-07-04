<template>
    <div class="container py-5">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm border-0 rounded-3">
                    <div class="card-body">
                        <ul class="nav nav-tabs nav-fill mb-4" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#profile-tab"
                                    type="button" role="tab" aria-selected="true">
                                    <i class="fas fa-user-circle me-2"></i>Thông Tin Cá Nhân
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#update-tab" type="button"
                                    role="tab" aria-selected="false">
                                    <i class="fas fa-user-edit me-2"></i>Cập Nhật Thông Tin
                                </button>
                            </li>
                        </ul>
                        <div class="tab-content">
                            <!-- View Tab -->
                            <div class="tab-pane fade show active" id="profile-tab" role="tabpanel">
                                <div class="row justify-content-center">
                                    <div class="col-lg-10">
                                        <div class="card border-0 shadow-sm rounded-3">
                                            <div class="card-header bg-danger text-white py-3">
                                                <h5 class="mb-0 fw-bold">
                                                    <i class="fas fa-address-card me-2"></i>Hồ sơ sức khỏe của bạn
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
                                                                <h6 class="mb-1 text-muted small">Email</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.email }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-phone text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Số Điện Thoại</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.phone }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-map-marker-alt text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Địa Chỉ</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.address }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    <div class="col-md-3">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-tint text-danger me-3 fs-3"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Nhóm máu</h6>
                                                                <p class="mb-0 fw-bold text-danger fs-5">{{ profile.blood_group }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-calendar-day text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Tuổi</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.age }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-venus-mars text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Giới tính</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.gender }}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-3">
                                                        <div class="d-flex align-items-center p-3 bg-light rounded shadow-xs">
                                                            <i class="fas fa-weight text-danger me-3 fs-4"></i>
                                                            <div>
                                                                <h6 class="mb-1 text-muted small">Cân nặng</h6>
                                                                <p class="mb-0 fw-bold">{{ profile.weight }} kg</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    <div class="col-12">
                                                        <div class="p-3 bg-light rounded shadow-xs">
                                                            <h6 class="text-muted small mb-2"><i class="fas fa-info-circle text-danger me-2"></i>Tình trạng sức khỏe / Bệnh sử</h6>
                                                            <p class="mb-0 fw-semibold">{{ profile.health_status || 'Không ghi nhận bệnh lý đặc biệt.' }}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Update Tab -->
                            <div class="tab-pane fade" id="update-tab" role="tabpanel">
                                <div class="row justify-content-center">
                                    <div class="col-lg-10">
                                        <div class="card border-0 shadow-sm rounded-3">
                                            <div class="card-header bg-danger text-white py-3">
                                                <h5 class="mb-0 fw-bold">
                                                    <i class="fas fa-user-edit me-2"></i>Chỉnh sửa hồ sơ cá nhân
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
                                                            <label class="form-label fw-bold text-secondary">Số Điện Thoại</label>
                                                            <input type="text" class="form-control" v-model="update_profile.phone" required>
                                                        </div>
                                                        <div class="col-12">
                                                            <label class="form-label fw-bold text-secondary">Địa Chỉ</label>
                                                            <input type="text" class="form-control" v-model="update_profile.address" required>
                                                        </div>
                                                        <div class="col-md-3">
                                                            <label class="form-label fw-bold text-secondary">Nhóm máu</label>
                                                            <select class="form-select" v-model="update_profile.blood_group" required>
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
                                                        <div class="col-md-3">
                                                            <label class="form-label fw-bold text-secondary">Tuổi</label>
                                                            <input type="number" class="form-control" v-model="update_profile.age" required min="18" max="65">
                                                        </div>
                                                        <div class="col-md-3">
                                                            <label class="form-label fw-bold text-secondary">Giới tính</label>
                                                            <select class="form-select" v-model="update_profile.gender" required>
                                                                <option value="Nam">Nam</option>
                                                                <option value="Nữ">Nữ</option>
                                                            </select>
                                                        </div>
                                                        <div class="col-md-3">
                                                            <label class="form-label fw-bold text-secondary">Cân nặng (kg)</label>
                                                            <input type="number" class="form-control" v-model="update_profile.weight" required min="45">
                                                        </div>
                                                        <div class="col-12">
                                                            <label class="form-label fw-bold text-secondary">Tình trạng sức khỏe</label>
                                                            <textarea class="form-control" rows="3" v-model="update_profile.health_status"></textarea>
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
    data() {
        return {
            profile: {},
            update_profile: {}
        }
    },
    mounted() {
        this.loadProfile();
    },
    methods: {
        loadProfile() {
            baseRequestBenhNhan.get('user/profile/data')
                .then(res => {
                    if (res.data.status) {
                        this.profile = res.data.data;
                        this.update_profile = { ...res.data.data };
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Không thể tải thông tin hồ sơ';
                    this.$toast.error(msg);
                });
        },
        updateProfile() {
            baseRequestBenhNhan.post('user/profile/update', this.update_profile)
                .then(res => {
                    if (res.data.status) {
                        this.loadProfile();
                        this.$toast.success(res.data.message);
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Lỗi cập nhật thông tin';
                    this.$toast.error(msg);
                });
        }
    }
}
</script>

<style scoped>
.form-control:focus, .form-select:focus {
    box-shadow: none;
    border-color: #dc3545;
}
.shadow-xs {
    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}
</style>