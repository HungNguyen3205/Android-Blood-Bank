import axios from "axios";
import { createToaster } from "@meforma/vue-toaster";
const toaster = createToaster({ position: "top-right" });
export default function (to, from, next) {
  var token = localStorage.getItem("token_benh_nhan");
  const apiUrl = import.meta.env.VITE_API_URL || "";
  axios
    .get(apiUrl + "/api/user/check-token", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
    .then((res) => {
      if (res.data.status) {
        localStorage.setItem("ho_ten_benh_nhan", res.data.data.name);
        next();
      } else {
        next("/login");
        toaster.error(res.data.message);
      }
    }).catch(() => {
      next("/login");
    });
}
