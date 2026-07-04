<template>
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-8 col-xl-7">
                <div class="card border-0 shadow-sm rounded-3">
                    <div class="card-header bg-danger text-white py-3">
                        <h4 class="mb-0 fw-bold"><i class="fas fa-heartbeat me-2"></i>Đăng ký lịch hiến máu</h4>
                    </div>
                    <div class="card-body p-4 p-md-5">
                        <!-- Instructions -->
                        <div class="alert alert-danger border-0 bg-danger-soft p-3 mb-4 rounded-3 text-danger">
                            <h5 class="fw-bold mb-2"><i class="fas fa-exclamation-triangle me-2"></i>Điều kiện để tham gia hiến máu:</h5>
                            <ul class="mb-0 small">
                                <li>Tuổi từ 18 đến 60 tuổi, cân nặng ít nhất 45 kg.</li>
                                <li>Không mắc các bệnh truyền nhiễm (HIV, viêm gan B, C, giang mai...).</li>
                                <li>Khoảng cách tối thiểu giữa 2 lần hiến máu là 12 tuần (khoảng 3 tháng).</li>
                                <li>Mang theo giấy tờ tùy thân (CCCD) khi đến điểm hiến máu.</li>
                            </ul>
                        </div>

                        <!-- Info display -->
                        <div class="row mb-4 p-3 bg-light rounded-3">
                            <div class="col-6 mb-2">
                                <span class="text-secondary small d-block">Họ và tên người hiến</span>
                                <strong class="text-dark">{{ userProfile.name }}</strong>
                            </div>
                            <div class="col-6 mb-2">
                                <span class="text-secondary small d-block">Nhóm máu đăng ký</span>
                                <strong class="text-danger fs-5">{{ userProfile.blood_group }}</strong>
                            </div>
                            <div class="col-6">
                                <span class="text-secondary small d-block">Cân nặng</span>
                                <strong class="text-dark">{{ userProfile.weight }} kg</strong>
                            </div>
                            <div class="col-6">
                                <span class="text-secondary small d-block">Sức khỏe hiện tại</span>
                                <strong class="text-dark">{{ userProfile.health_status || 'Khỏe mạnh' }}</strong>
                            </div>
                        </div>

                        <!-- Form -->
                        <form @submit.prevent="submitRequest">
                            <div class="mb-3">
                                <label class="form-label fw-bold text-secondary">Chọn ngày hiến máu mong muốn</label>
                                <input type="date" class="form-control" v-model="form.donation_date" required :min="minDate" />
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-bold text-secondary">Thể tích máu đề xuất (mL)</label>
                                <select class="form-select" v-model="form.volume" required>
                                    <option value="250">250 mL</option>
                                    <option value="350">350 mL (Khuyên dùng)</option>
                                    <option value="450">450 mL</option>
                                </select>
                            </div>
                            <div class="mb-4">
                                <label class="form-label fw-bold text-secondary">Ghi chú sức khỏe / Khác</label>
                                <textarea class="form-control" rows="3" v-model="form.notes" placeholder="Ghi chú thêm về sức khỏe hiện tại hoặc thời gian cụ thể mong muốn..."></textarea>
                            </div>
                            
                            <div class="d-grid">
                                <button type="submit" class="btn btn-danger py-2.5 fw-bold shadow-sm">
                                    <i class="fas fa-check me-2"></i>Xác nhận đăng ký hiến máu
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import baseRequestBenhNhan from '../../../core/baseRequestBenhNhan';
export default {
    name: 'DonateRequest',
    data() {
        return {
            userProfile: {},
            form: {
                donation_date: '',
                volume: 350,
                notes: ''
            },
            minDate: ''
        }
    },
    mounted() {
        this.loadProfile();
        this.setMinDate();
    },
    methods: {
        loadProfile() {
            baseRequestBenhNhan.get('user/profile/data')
                .then(res => {
                    if (res.data.status) {
                        this.userProfile = res.data.data;
                    }
                })
                .catch(() => {
                    this.$toast.error('Vui lòng hoàn thành hồ sơ cá nhân trước.');
                });
        },
        setMinDate() {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            this.minDate = tomorrow.toISOString().split('T')[0];
        },
        submitRequest() {
            if (this.userProfile.weight < 45) {
                this.$toast.error('Yêu cầu cân nặng tối thiểu là 45kg để hiến máu!');
                return;
            }
            baseRequestBenhNhan.post('donation/create', this.form)
                .then(res => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.$router.push('/my-requests');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(() => {
                    this.$toast.error('Lỗi khi gửi yêu cầu hiến máu');
                });
        }
    }
}
</script>

<style scoped>
.bg-danger-soft {
    background-color: rgba(220, 53, 69, 0.08);
}
.form-control:focus, .form-select:focus {
    box-shadow: none;
    border-color: #dc3545;
}
</style>
