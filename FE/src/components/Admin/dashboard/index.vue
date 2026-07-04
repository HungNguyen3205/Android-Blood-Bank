<template>
  <div class="container py-4">
    <div class="row mb-4">
      <div class="col">
        <h2 class="fw-bold text-dark"><i class="fas fa-chart-line text-danger me-2"></i>Dashboard Quản Trị Viên</h2>
        <p class="text-muted">Tổng quan số liệu và trạng thái kho máu của hệ thống RedLife</p>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="row g-3 mb-4">
      <div class="col-md-4 col-xl-2.4">
        <div class="card border-0 shadow-sm bg-white rounded-3 p-3">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-secondary small fw-bold">Tổng Người Dùng</span>
              <h3 class="fw-bold mt-1 mb-0">{{ stats.totalUsers }}</h3>
            </div>
            <div class="icon-box bg-danger-light text-danger"><i class="fas fa-users fs-4"></i></div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-xl-2.4">
        <div class="card border-0 shadow-sm bg-white rounded-3 p-3">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-secondary small fw-bold">Lượt Đăng Ký Hiến</span>
              <h3 class="fw-bold mt-1 mb-0">{{ stats.totalDonations }}</h3>
            </div>
            <div class="icon-box bg-success-light text-success"><i class="fas fa-heartbeat fs-4"></i></div>
          </div>
        </div>
      </div>
      <div class="col-md-4 col-xl-2.4">
        <div class="card border-0 shadow-sm bg-white rounded-3 p-3">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-secondary small fw-bold">Yêu Cầu Nhận Máu</span>
              <h3 class="fw-bold mt-1 mb-0">{{ stats.totalProcurements }}</h3>
            </div>
            <div class="icon-box bg-warning-light text-warning"><i class="fas fa-hand-holding-medical fs-4"></i></div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-xl-2.4">
        <div class="card border-0 shadow-sm bg-white rounded-3 p-3">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-secondary small fw-bold">Đăng Ký Đang Chờ</span>
              <h3 class="fw-bold mt-1 mb-0 text-success">{{ stats.pendingDonations }}</h3>
            </div>
            <div class="icon-box bg-success-light text-success"><i class="fas fa-clock fs-4"></i></div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-xl-2.4">
        <div class="card border-0 shadow-sm bg-white rounded-3 p-3">
          <div class="d-flex align-items-center justify-content-between">
            <div>
              <span class="text-secondary small fw-bold">Yêu Cầu Đang Chờ</span>
              <h3 class="fw-bold mt-1 mb-0 text-warning">{{ stats.pendingProcurements }}</h3>
            </div>
            <div class="icon-box bg-warning-light text-warning"><i class="fas fa-clock fs-4"></i></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Chart & Table row -->
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm rounded-3 bg-white p-4">
          <h5 class="fw-bold mb-4 text-dark"><i class="fas fa-chart-bar text-danger me-2"></i>Biểu đồ dung tích kho máu (mL)</h5>
          <div style="height: 320px; position: relative;">
            <canvas id="stockChart"></canvas>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card border-0 shadow-sm rounded-3 bg-white p-4 h-100">
          <h5 class="fw-bold mb-4 text-dark"><i class="fas fa-table text-danger me-2"></i>Chi tiết tồn kho nhóm máu</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle">
              <thead class="table-light">
                <tr>
                  <th>Nhóm Máu</th>
                  <th class="text-end">Dung Tích (mL)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="s in stock" :key="s.id">
                  <td><span class="badge bg-danger px-3 py-2 fs-6">{{ s.blood_group }}</span></td>
                  <td class="text-end fw-bold text-secondary">{{ s.volume.toLocaleString() }} mL</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import baseRequestAdmin from "../../../core/baseRequestAdmin.js";
import Chart from 'chart.js/auto';

export default {
  name: "AdminDashboard",
  data() {
    return {
      stats: {
        totalUsers: 0,
        totalDonations: 0,
        totalProcurements: 0,
        pendingDonations: 0,
        pendingProcurements: 0
      },
      stock: [],
      chart: null
    };
  },
  mounted() {
    this.fetchData();
  },
  methods: {
    fetchData() {
      baseRequestAdmin.get("dashboard/stats")
        .then(res => {
          if (res.data.status) {
            this.stats = res.data.stats;
            this.stock = res.data.stock;
            this.$nextTick(() => {
              this.renderChart();
            });
          }
        })
        .catch(() => {
          this.$toast.error("Không thể tải số liệu thống kê");
        });
    },
    renderChart() {
      const ctx = document.getElementById('stockChart').getContext('2d');
      if (this.chart) {
        this.chart.destroy();
      }

      const labels = this.stock.map(s => s.blood_group);
      const data = this.stock.map(s => s.volume);

      this.chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Thể tích khả dụng (mL)',
            data: data,
            backgroundColor: '#dc3545',
            borderColor: '#b21f2d',
            borderWidth: 1,
            borderRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return value.toLocaleString() + ' mL';
                }
              }
            }
          }
        }
      });
    }
  }
};
</script>

<script setup>
</script>

<style scoped>
.icon-box {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bg-danger-light {
  background-color: rgba(220, 53, 69, 0.1);
}
.bg-success-light {
  background-color: rgba(40, 167, 69, 0.1);
}
.bg-warning-light {
  background-color: rgba(255, 193, 7, 0.1);
}
.col-xl-2\.4 {
  flex: 0 0 auto;
  width: 20%;
}
@media (max-width: 1200px) {
  .col-xl-2\.4 {
    width: 33.333%;
  }
}
@media (max-width: 768px) {
  .col-xl-2\.4 {
    width: 50%;
  }
}
</style>