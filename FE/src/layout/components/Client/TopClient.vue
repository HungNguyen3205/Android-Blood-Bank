<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top py-2">
        <div class="container-fluid">
            <a class="navbar-brand d-flex align-items-center gap-2" href="/">
                <img src="../../../assets/images/logo-icon.png" alt="logo icon" width="36" height="36">
                <span class="fw-bold fs-4 text-danger">RedLife Blood Bank</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar"
                aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainNavbar">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link class="nav-link d-flex align-items-center gap-2" to="/">
                            <i class="fas fa-home fs-5 text-danger"></i>
                            <span class="fw-semibold">Trang chủ</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link d-flex align-items-center gap-2" to="/donors">
                            <i class="fas fa-search fs-5 text-primary"></i>
                            <span class="fw-semibold">Tìm người hiến máu</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link d-flex align-items-center gap-2" to="/register-donation">
                            <i class="fas fa-heartbeat fs-5 text-danger"></i>
                            <span class="fw-semibold">Đăng ký hiến máu</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link d-flex align-items-center gap-2" to="/request-blood">
                            <i class="fas fa-hand-holding-medical fs-5 text-warning"></i>
                            <span class="fw-semibold">Yêu cầu nhận máu</span>
                        </router-link>
                    </li>
                </ul>

                <!-- User Dropdown when logged in -->
                <div v-if="isLoggedIn" class="user-box dropdown">
                    <a class="d-flex align-items-center nav-link dropdown-toggle dropdown-toggle-nocaret" href="#"
                        role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="../../../assets/images/avatars/avatar-1.png"
                            class="user-img rounded-circle border border-2 border-danger" alt="user avatar"
                            style="width: 40px; height: 40px; object-fit: cover;">
                        <div class="user-info ps-3">
                            <p class="user-name mb-0 fw-semibold text-dark">{{ userProfile.name || 'Người dùng' }}</p>
                            <small class="text-muted">{{ userProfile.email || '' }}</small>
                        </div>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0">
                        <li>
                            <router-link to="/profile" class="dropdown-item">
                                <i class="fas fa-user-circle me-2 text-danger"></i>
                                <span>Thông tin cá nhân</span>
                            </router-link>
                        </li>
                        <li>
                            <router-link to="/my-requests" class="dropdown-item">
                                <i class="fas fa-history me-2 text-success"></i>
                                <span>Lịch sử yêu cầu</span>
                            </router-link>
                        </li>
                        <li>
                            <hr class="dropdown-divider">
                        </li>
                        <li>
                            <a class="dropdown-item text-danger" href="javascript:;" @click="logout()">
                                <i class="fas fa-sign-out-alt me-2 text-danger"></i>
                                <span>Đăng xuất</span>
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Buttons when not logged in -->
                <div v-else class="d-flex gap-2">
                    <router-link to="/dang-ky">
                        <button class="btn btn-outline-danger rounded-pill px-4">
                            <i class="fas fa-user-plus me-2"></i>Đăng ký
                        </button>
                    </router-link>
                    <router-link to="/login">
                        <button class="btn btn-danger rounded-pill px-4">
                            <i class="fas fa-sign-in-alt me-2"></i>Đăng nhập
                        </button>
                    </router-link>
                </div>
            </div>
        </div>
    </nav>
</template>

<script>
import baseRequestBenhNhan from '../../../core/baseRequestBenhNhan';

export default {
    data() {
        return {
            isLoggedIn: false,
            userProfile: {
                name: '',
                email: '',
            }
        }
    },
    mounted() {
        this.checkLoginStatus();
    },
    methods: {
        checkLoginStatus() {
            const token = localStorage.getItem('token_benh_nhan');
            if (token) {
                this.isLoggedIn = true;
                this.loadUserProfile();
            } else {
                this.isLoggedIn = false;
            }
        },
        loadUserProfile() {
            baseRequestBenhNhan.get('user/profile/data')
                .then(res => {
                    if (res.data.status) {
                        this.userProfile = res.data.data;
                    }
                })
                .catch(() => {
                    this.logout();
                });
        },
        logout() {
            localStorage.removeItem('token_benh_nhan');
            localStorage.removeItem('ho_ten_benh_nhan');
            this.isLoggedIn = false;
            this.$toast.success('Đăng xuất thành công');
            this.$router.push('/');
        }
    },
    watch: {
        '$route'() {
            this.checkLoginStatus();
        }
    }
}
</script>

<style scoped>
.navbar-nav .nav-link {
    position: relative;
    padding: 0.5rem 1rem;
    color: var(--bs-dark);
    transition: all 0.3s ease;
}

.navbar-nav .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background-color: var(--bs-danger);
    transition: all 0.3s ease;
    transform: translateX(-50%);
}

.navbar-nav .nav-link:hover::after,
.navbar-nav .nav-link.router-link-active::after {
    width: 80%;
}

.navbar-nav .nav-link:hover,
.navbar-nav .nav-link.router-link-active {
    color: var(--bs-danger);
}

.navbar-nav .nav-link i {
    transition: all 0.3s ease;
}

.navbar-nav .nav-link:hover i,
.navbar-nav .nav-link.router-link-active i {
    color: var(--bs-danger) !important;
}

.dropdown-menu {
    border: none;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.dropdown-item {
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
}

.dropdown-item.router-link-active {
    color: var(--bs-danger);
    background-color: rgba(var(--bs-danger-rgb), 0.1);
}

.dropdown-item.router-link-active i {
    color: var(--bs-danger) !important;
}

.dropdown-item:hover {
    background-color: var(--bs-danger);
    color: white;
}

.dropdown-item:hover i {
    color: white !important;
}
</style>