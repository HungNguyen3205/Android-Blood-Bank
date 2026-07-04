<template>
    <div class="container py-5">
        <div class="row">
            <div class="col-12">
                <div class="card shadow-sm border-0 rounded-3">
                    <div class="card-body">
                        <!-- Navigation tabs -->
                        <ul class="nav nav-tabs nav-fill mb-4" role="tablist">
                            <li class="nav-item" role="presentation">
                                <button class="nav-link active text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#donations-tab"
                                    type="button" role="tab" aria-selected="true">
                                    <i class="fas fa-heartbeat me-2"></i>Đăng ký hiến máu
                                </button>
                            </li>
                            <li class="nav-item" role="presentation">
                                <button class="nav-link text-danger fw-bold" data-bs-toggle="tab" data-bs-target="#procurements-tab" type="button"
                                    role="tab" aria-selected="false">
                                    <i class="fas fa-hand-holding-medical me-2"></i>Yêu cầu nhận máu
                                </button>
                            </li>
                        </ul>

                        <div class="tab-content">
                            <!-- Donations Tab -->
                            <div class="tab-pane fade show active" id="donations-tab" role="tabpanel">
                                <h5 class="fw-bold mb-3 text-dark"><i class="fas fa-history text-danger me-2"></i>Lịch sử đăng ký hiến máu</h5>
                                
                                <div v-if="donations.length === 0" class="text-center py-4 bg-light rounded">
                                    <p class="text-muted mb-0">Bạn chưa đăng ký hiến máu lần nào.</p>
                                    <router-link to="/register-donation" class="btn btn-danger btn-sm mt-2 fw-bold">Đăng ký ngay</router-link>
                                </div>

                                <div v-else class="table-responsive">
                                    <table class="table table-hover align-middle">
                                        <thead class="table-light">
                                            <tr>
                                                <th>Mã yêu cầu</th>
                                                <th>Ngày đăng ký</th>
                                                <th>Thể tích hiến</th>
                                                <th>Trạng thái</th>
                                                <th>Ghi chú sức khỏe</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="d in donations" :key="d.id">
                                                <td>#DON-{{ d.id }}</td>
                                                <td>{{ formatDate(d.donation_date) }}</td>
                                                <td>{{ d.volume }} mL</td>
                                                <td>
                                                    <span :class="getStatusClass(d.status)" class="badge px-3 py-2 rounded-pill fw-semibold">
                                                        {{ getStatusLabel(d.status) }}
                                                    </span>
                                                </td>
                                                <td>{{ d.notes || '-' }}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <!-- Procurements Tab -->
                            <div class="tab-pane fade" id="procurements-tab" role="tabpanel">
                                <h5 class="fw-bold mb-3 text-dark"><i class="fas fa-history text-danger me-2"></i>Lịch sử yêu cầu nhận máu</h5>

                                <div v-if="procurements.length === 0" class="text-center py-4 bg-light rounded">
                                    <p class="text-muted mb-0">Bạn chưa gửi yêu cầu nhận máu lần nào.</p>
                                    <router-link to="/request-blood" class="btn btn-danger btn-sm mt-2 fw-bold">Tạo yêu cầu</router-link>
                                </div>

                                <div v-else class="table-responsive">
                                    <table class="table table-hover align-middle">
                                        <thead class="table-light">
                                            <tr>
                                                <th>Mã yêu cầu</th>
                                                <th>Nhóm máu</th>
                                                <th>Thể tích cần nhận</th>
                                                <th>Ngày cần nhận</th>
                                                <th>Trạng thái</th>
                                                <th>Lý do / Chỉ định</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="p in procurements" :key="p.id">
                                                <td>#REQ-{{ p.id }}</td>
                                                <td><span class="badge bg-danger">{{ p.blood_group }}</span></td>
                                                <td>{{ p.volume_needed }} mL</td>
                                                <td>{{ formatDate(p.date_needed) }}</td>
                                                <td>
                                                    <span :class="getStatusClass(p.status)" class="badge px-3 py-2 rounded-pill fw-semibold">
                                                        {{ getStatusLabel(p.status) }}
                                                    </span>
                                                </td>
                                                <td>{{ p.doctor_note || '-' }}</td>
                                            </tr>
                                        </tbody>
                                    </table>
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
    name: 'RequestsHistory',
    data() {
        return {
            donations: [],
            procurements: []
        }
    },
    mounted() {
        this.fetchHistory();
    },
    methods: {
        fetchHistory() {
            baseRequestBenhNhan.get('history')
                .then(res => {
                    if (res.data.status) {
                        this.donations = res.data.donations;
                        this.procurements = res.data.procurements;
                    }
                })
                .catch(() => {
                    this.$toast.error('Lỗi khi tải lịch sử yêu cầu');
                });
        },
        formatDate(date) {
            try {
                if (!date) return '-';
                const d = new Date(date);
                if (isNaN(d.getTime())) return date;
                const pad = (n) => (n < 10 ? '0' + n : '' + n);
                return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
            } catch (e) {
                return date;
            }
        },
        getStatusClass(status) {
            switch(status) {
                case 'pending': return 'bg-warning text-dark';
                case 'approved': return 'bg-primary text-white';
                case 'completed': return 'bg-success text-white';
                case 'cancelled': return 'bg-danger text-white';
                default: return 'bg-secondary text-white';
            }
        },
        getStatusLabel(status) {
            switch(status) {
                case 'pending': return 'Đang chờ duyệt';
                case 'approved': return 'Đã chấp nhận';
                case 'completed': return 'Đã hoàn thành';
                case 'cancelled': return 'Đã hủy bỏ';
                default: return status;
            }
        }
    }
}
</script>

<style scoped>
.table th {
    font-weight: 600;
    color: #495057;
}
</style>