import { createRouter, createWebHistory } from "vue-router";
import checkAdmin from "./checkAdmin";
import checkBenhNhan from "./checkBenhNhan";

const routes = [
  // Client (User) Routes
  {
    path: "/",
    component: () => import("../components/Client/TrangChu/index.vue"),
    meta: { layout: "client" },
  },
  {
    path: "/login",
    component: () => import("../components/Client/login/index.vue"),
    meta: { layout: "client" },
  },
  {
    path: "/dang-ky",
    component: () => import("../components/Client/dangKy/index.vue"),
    meta: { layout: "client" },
  },
  {
    path: "/profile",
    component: () => import("../components/Client/Profile/index.vue"),
    meta: { layout: "client" },
    beforeEnter: checkBenhNhan,
  },
  {
    path: "/donors",
    component: () => import("../components/Client/TimKiem/index.vue"),
    meta: { layout: "client" },
  },
  {
    path: "/register-donation",
    component: () => import("../components/Client/DangKyHienMau/index.vue"),
    meta: { layout: "client" },
    beforeEnter: checkBenhNhan,
  },
  {
    path: "/request-blood",
    component: () => import("../components/Client/YeuCauMau/index.vue"),
    meta: { layout: "client" },
    beforeEnter: checkBenhNhan,
  },
  {
    path: "/my-requests",
    component: () => import("../components/Client/LichHen/index.vue"),
    meta: { layout: "client" },
    beforeEnter: checkBenhNhan,
  },

  // Admin Routes
  {
    path: "/admin/login",
    component: () => import("../components/Admin/login/index.vue"),
    meta: { layout: "blank" },
  },
  {
    path: "/admin/dashboard",
    component: () => import("../components/Admin/dashboard/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
  {
    path: "/admin/profile",
    component: () => import("../components/Admin/Profile/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
  {
    path: "/admin/users",
    component: () => import("../components/Admin/NguoiDung/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
  {
    path: "/admin/donations",
    component: () => import("../components/Admin/Donation/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
  {
    path: "/admin/procurements",
    component: () => import("../components/Admin/Procurement/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
  {
    path: "/admin/stock",
    component: () => import("../components/Admin/BloodStock/index.vue"),
    meta: { layout: "admin" },
    beforeEnter: checkAdmin,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});

export default router;
