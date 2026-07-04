<template>
    <div>
        <!-- Hero Section -->
        <div class="hero-section text-white py-5 position-relative" style="background: linear-gradient(rgba(220, 53, 69, 0.9), rgba(167, 29, 42, 0.95)), url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1500&q=80') no-repeat center center/cover;">
            <div class="container py-5 text-center">
                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <span class="badge bg-white text-danger mb-3 px-3 py-2 fs-6 fw-bold text-uppercase tracking-wider">Mỗi giọt máu cho đi, một cuộc đời ở lại</span>
                        <h1 class="display-4 fw-bold mb-3">Ngân Hàng Máu RedLife</h1>
                        <p class="lead mb-4 opacity-90">Tìm kiếm người hiến máu nhanh chóng, chính xác. Đăng ký hiến máu dễ dàng để cùng chung tay cứu sống hàng triệu người bệnh cần máu điều trị tại các bệnh viện.</p>
                        <div class="d-flex flex-wrap justify-content-center gap-3">
                            <router-link to="/donors" class="btn btn-light btn-lg px-4 fw-bold text-danger shadow-sm">
                                <i class="fas fa-search me-2"></i>Tìm người hiến máu
                            </router-link>
                            <router-link to="/register-donation" class="btn btn-outline-light btn-lg px-4 fw-bold shadow-sm">
                                <i class="fas fa-heartbeat me-2"></i>Đăng ký hiến máu
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Live Blood Stock Section -->
        <div class="container py-5">
            <div class="text-center mb-5">
                <span class="text-danger fw-bold text-uppercase tracking-wider">Trạng thái kho máu</span>
                <h2 class="fw-bold mt-2">Lượng máu khả dụng hiện tại</h2>
                <p class="text-muted">Cập nhật trực tiếp số lượng máu dự trữ trong hệ thống</p>
            </div>
            
            <div class="row g-4">
                <div v-for="stock in bloodStocks" :key="stock.id" class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm text-center py-4 position-relative overflow-hidden group-card hover-lift">
                        <div class="blood-bg-accent"></div>
                        <div class="mb-3 position-relative">
                            <i class="fas fa-tint text-danger fs-1"></i>
                            <span class="blood-text-overlay">{{ stock.blood_group }}</span>
                        </div>
                        <h5 class="fw-bold mb-1">{{ stock.blood_group }}</h5>
                        <p class="text-secondary mb-0 fw-semibold">{{ formatVolume(stock.volume) }} mL</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Features Grid -->
        <div class="bg-light py-5">
            <div class="container py-4">
                <div class="text-center mb-5">
                    <span class="text-danger fw-bold text-uppercase tracking-wider">Tiện ích ứng dụng</span>
                    <h2 class="fw-bold mt-2">Tại sao chọn RedLife?</h2>
                </div>
                <div class="row g-4">
                    <div class="col-md-4">
                        <div class="card border-0 h-100 p-4 shadow-sm text-center rounded-4">
                            <div class="icon-circle bg-danger-soft text-danger mx-auto mb-4">
                                <i class="fas fa-bolt fs-3"></i>
                            </div>
                            <h4 class="fw-bold mb-3">Kết nối tức thì</h4>
                            <p class="text-muted mb-0">Hệ thống cho phép người dùng tìm kiếm thông tin người hiến phù hợp theo nhóm máu và địa chỉ chỉ trong vài giây.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card border-0 h-100 p-4 shadow-sm text-center rounded-4">
                            <div class="icon-circle bg-danger-soft text-danger mx-auto mb-4">
                                <i class="fas fa-shield-alt fs-3"></i>
                            </div>
                            <h4 class="fw-bold mb-3">Thông tin chính xác</h4>
                            <p class="text-muted mb-0">Thông tin sức khỏe, nhóm máu và lịch sử hiến máu của donor được ghi nhận chính xác và cập nhật liên tục.</p>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card border-0 h-100 p-4 shadow-sm text-center rounded-4">
                            <div class="icon-circle bg-danger-soft text-danger mx-auto mb-4">
                                <i class="fas fa-hospital fs-3"></i>
                            </div>
                            <h4 class="fw-bold mb-3">Hỗ trợ các cơ sở y tế</h4>
                            <p class="text-muted mb-0">Rút ngắn thời gian tìm kiếm nguồn máu hiếm cho các bệnh viện, phòng khám lớn nhỏ trong các ca phẫu thuật khẩn cấp.</p>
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
    name: 'HomeView',
    data() {
        return {
            bloodStocks: []
        }
    },
    mounted() {
        this.fetchStock();
    },
    methods: {
        fetchStock() {
            baseRequestBenhNhan.get('stock/public')
                .then(res => {
                    if (res.data.status) {
                        this.bloodStocks = res.data.data;
                    }
                })
                .catch(() => {
                    // Fallback default
                    this.bloodStocks = [
                        { id: 1, blood_group: 'A+', volume: 5000 },
                        { id: 2, blood_group: 'A-', volume: 5000 },
                        { id: 3, blood_group: 'B+', volume: 5000 },
                        { id: 4, blood_group: 'B-', volume: 5000 },
                        { id: 5, blood_group: 'O+', volume: 5000 },
                        { id: 6, blood_group: 'O-', volume: 5000 },
                        { id: 7, blood_group: 'AB+', volume: 5000 },
                        { id: 8, blood_group: 'AB-', volume: 5000 }
                    ];
                });
        },
        formatVolume(vol) {
            return vol.toLocaleString();
        }
    }
}
</script>

<style scoped>
.hover-lift {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08) !important;
}
.blood-bg-accent {
    position: absolute;
    top: -50px;
    right: -50px;
    width: 100px;
    height: 100px;
    background: rgba(220, 53, 69, 0.05);
    border-radius: 50%;
}
.blood-text-overlay {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 11px;
    color: white;
    font-weight: bold;
}
.icon-circle {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.bg-danger-soft {
    background-color: rgba(220, 53, 69, 0.1);
}
.tracking-wider {
    letter-spacing: 0.1em;
}
</style>