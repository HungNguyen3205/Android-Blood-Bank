<template>
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-8 col-xl-7">
                <div class="card border-0 shadow-sm rounded-3">
                    <div class="card-header bg-danger text-white py-3">
                        <h4 class="mb-0 fw-bold"><i class="fas fa-hand-holding-medical me-2"></i>Tạo yêu cầu nhận máu khẩn cấp</h4>
                    </div>
                    <div class="card-body p-4 p-md-5">
                        <div class="alert alert-warning border-0 bg-warning-soft p-3 mb-4 rounded-3 text-dark">
                            <h6 class="fw-bold mb-1"><i class="fas fa-info-circle me-2"></i>Lưu ý quan trọng:</h6>
                            <p class="mb-0 small">Các yêu cầu sẽ được chuyển đến ban quản trị kiểm duyệt và đối chiếu với lượng máu hiện có trong kho. Bạn nên đính kèm chỉ định của bác sĩ điều trị để được xử lý nhanh hơn.</p>
                        </div>

                        <!-- Form -->
                        <form @submit.prevent="submitRequest">
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label class="form-label fw-bold text-secondary">Nhóm máu cần nhận</label>
                                    <select class="form-select" v-model="form.blood_group" required>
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
                                <div class="col-md-6 mb-3">
                                    <label class="form-label fw-bold text-secondary">Thể tích cần nhận (mL)</label>
                                    <input type="number" class="form-control" v-model="form.volume_needed" required min="100" placeholder="Ví dụ: 350, 700" />
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-bold text-secondary">Ngày cần nhận máu</label>
                                <input type="date" class="form-control" v-model="form.date_needed" required :min="minDate" />
                            </div>
                            <div class="mb-4">
                                <label class="form-label fw-bold text-secondary">Lý do nhận / Chỉ định của bác sĩ điều trị</label>
                                <textarea class="form-control" rows="4" v-model="form.doctor_note" required placeholder="Ghi chi tiết tình trạng bệnh lý, bệnh viện điều trị và chỉ định bác sĩ..."></textarea>
                            </div>
                            
                            <div class="d-grid">
                                <button type="submit" class="btn btn-danger py-2.5 fw-bold shadow-sm">
                                    <i class="fas fa-paper-plane me-2"></i>Gửi yêu cầu máu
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
    name: 'ProcurementRequest',
    data() {
        return {
            form: {
                blood_group: '',
                volume_needed: '',
                date_needed: '',
                doctor_note: ''
            },
            minDate: ''
        }
    },
    mounted() {
        this.setMinDate();
    },
    methods: {
        setMinDate() {
            const today = new Date();
            this.minDate = today.toISOString().split('T')[0];
        },
        submitRequest() {
            baseRequestBenhNhan.post('procurement/create', this.form)
                .then(res => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.$router.push('/my-requests');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(() => {
                    this.$toast.error('Lỗi khi gửi yêu cầu nhận máu');
                });
        }
    }
}
</script>

<style scoped>
.bg-warning-soft {
    background-color: rgba(255, 193, 7, 0.1);
}
.form-control:focus, .form-select:focus {
    box-shadow: none;
    border-color: #dc3545;
}
</style>
