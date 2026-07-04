<template>
    <div class="nav-container primary-menu">
        <div class="mobile-topbar-header">
            <div>
                <img src="../../../assets/images/logo-icon.png" class="logo-icon" alt="logo icon">
            </div>
            <div>
                <h4 class="logo-text text-danger">Blood Bank Admin</h4>
            </div>
            <div class="toggle-icon ms-auto"><i class='bx bx-arrow-to-left'></i>
            </div>
        </div>
        <nav class="navbar navbar-expand-xl w-100">
            <ul class="navbar-nav justify-content-start flex-grow-1 gap-1">
                <!-- Dashboard -->
                <li class="nav-item">
                    <router-link to="/admin/dashboard" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-home-circle"></i></div>
                        <div class="menu-title">Dashboard</div>
                    </router-link>
                </li>

                <!-- Quản lý Người dùng -->
                <li class="nav-item">
                    <router-link to="/admin/users" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-user"></i></div>
                        <div class="menu-title">Quản lý người hiến / nhận</div>
                    </router-link>
                </li>

                <!-- Quản lý Đăng ký Hiến máu -->
                <li class="nav-item">
                    <router-link to="/admin/donations" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-heart"></i></div>
                        <div class="menu-title">Quản lý hiến máu</div>
                    </router-link>
                </li>

                <!-- Quản lý Yêu cầu Nhận máu -->
                <li class="nav-item">
                    <router-link to="/admin/procurements" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-hand-holding-water"></i></div>
                        <div class="menu-title">Quản lý yêu cầu máu</div>
                    </router-link>
                </li>

                <!-- Quản lý Kho máu -->
                <li class="nav-item">
                    <router-link to="/admin/stock" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-droplet"></i></div>
                        <div class="menu-title">Quản lý kho máu</div>
                    </router-link>
                </li>

                <!-- Thông tin Admin -->
                <li class="nav-item">
                    <router-link to="/admin/profile" class="nav-link">
                        <div class="parent-icon"><i class="bx bx-user-circle"></i></div>
                        <div class="menu-title">Hồ sơ cá nhân</div>
                    </router-link>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script>
export default {
    name: 'MenuRocker'
}
</script>

<style scoped>
.nav-link {
    display: flex;
    align-items: center;
    padding: 10px 15px;
    color: #6c757d;
    transition: all .3s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
    color: #dc3545;
    background: rgba(220, 53, 69, 0.1);
}

.parent-icon {
    font-size: 20px;
    line-height: 1;
    margin-right: 10px;
}

.menu-title {
    font-size: 14px;
    font-weight: 500;
}
</style>