<template>
    <div class="container py-5">
        <div class="row">
            <!-- Search & Filter sidebar -->
            <div class="col-lg-4 mb-4">
                <div class="card border-0 shadow-sm rounded-3">
                    <div class="card-header bg-danger text-white py-3">
                        <h5 class="mb-0 fw-bold"><i class="fas fa-filter me-2"></i>Tìm kiếm nhanh</h5>
                    </div>
                    <div class="card-body p-4">
                        <div class="mb-3">
                            <label class="form-label fw-bold text-secondary">Nhóm máu cần tìm</label>
                            <select class="form-select bg-light border-0 py-2.5" v-model="filter.blood_group">
                                <option value="">Tất cả nhóm máu</option>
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
                            <label class="form-label fw-bold text-secondary">Địa điểm / Khu vực</label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-0"><i class="fas fa-map-marker-alt text-danger"></i></span>
                                <input type="text" class="form-control bg-light border-0 py-2.5" placeholder="Ví dụ: Hà Nội, Quận 1..." v-model="filter.address" />
                            </div>
                        </div>
                        <div class="d-grid">
                            <button class="btn btn-danger py-2.5 fw-bold shadow-sm" @click="searchDonors">
                                <i class="fas fa-search me-2"></i>Tìm kiếm người hiến
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Donors List -->
            <div class="col-lg-8">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h4 class="fw-bold mb-0 text-dark">
                        <i class="fas fa-users text-danger me-2"></i>Danh sách người hiến máu khả dụng
                    </h4>
                    <span class="badge bg-danger rounded-pill px-3 py-2 fw-semibold">{{ donors.length }} kết quả</span>
                </div>

                <div v-if="donors.length === 0" class="card border-0 shadow-sm text-center py-5 rounded-3">
                    <div class="card-body">
                        <i class="fas fa-user-slash text-muted display-4 mb-3"></i>
                        <h5 class="fw-bold text-secondary">Không tìm thấy người hiến máu phù hợp</h5>
                        <p class="text-muted">Hãy thử thay đổi tiêu chí tìm kiếm hoặc lọc theo nhóm máu khác.</p>
                    </div>
                </div>

                <div v-else class="row g-3">
                    <div v-for="donor in donors" :key="donor.id" class="col-12">
                        <div class="card border-0 shadow-sm rounded-3 overflow-hidden donor-card">
                            <div class="card-body p-4 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                                <div class="d-flex align-items-center mb-3 mb-md-0">
                                    <!-- Blood Group circle -->
                                    <div class="blood-badge me-4 shadow-sm">
                                        <span class="fs-4 fw-bold text-white">{{ donor.blood_group }}</span>
                                    </div>
                                    <div>
                                        <h5 class="fw-bold text-dark mb-1">{{ donor.name }}</h5>
                                        <p class="text-muted mb-1small"><i class="fas fa-map-marker-alt text-danger me-2"></i>{{ donor.address }}</p>
                                        <div class="d-flex gap-3 text-secondary small">
                                            <span><strong>Tuổi:</strong> {{ donor.age || 'N/A' }}</span>
                                            <span><strong>Giới tính:</strong> {{ donor.gender || 'N/A' }}</span>
                                            <span><strong>Cân nặng:</strong> {{ donor.weight || 'N/A' }} kg</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="d-flex flex-column align-items-md-end w-100 w-md-auto border-top pt-3 pt-md-0 border-md-top-0 border-light">
                                    <span class="badge bg-success-soft text-success px-3 py-2 mb-2 rounded-pill fw-semibold"><i class="fas fa-check-circle me-1"></i>Sẵn sàng hiến</span>
                                    <a :href="'tel:' + donor.phone" class="btn btn-danger btn-sm px-3 fw-bold rounded-pill shadow-xs w-100 text-center">
                                        <i class="fas fa-phone-alt me-2"></i>Liên hệ: {{ donor.phone }}
                                    </a>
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
    name: 'DonorSearch',
    data() {
        return {
            filter: {
                blood_group: '',
                address: ''
            },
            donors: []
        }
    },
    mounted() {
        this.searchDonors();
    },
    methods: {
        searchDonors() {
            baseRequestBenhNhan.post('user/donors/search', this.filter)
                .then(res => {
                    if (res.data.status) {
                        this.donors = res.data.data;
                    }
                })
                .catch(() => {
                    this.$toast.error('Lỗi khi tải danh sách người hiến máu');
                });
        }
    }
}
</script>

<style scoped>
.blood-badge {
    width: 60px;
    height: 60px;
    background-color: #dc3545;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 60px;
}
.bg-success-soft {
    background-color: rgba(40, 167, 69, 0.1);
}
.donor-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.donor-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.05) !important;
}
.form-select:focus, .form-control:focus {
    box-shadow: none;
    border: 1px solid #dc3545;
}
</style>
