import apiClient from "./client"
import authStorage from "../auth/storage";

const requestDigits = (email) => apiClient.post("/api/recovery/requestdigits", { email });

const verifyDigits = (email, digits) => apiClient.post("/api/recovery/verifydigits", { email, digits });

const setNewPassword = (email, password) => apiClient.post("/api/recovery/resetpassword", { email, password });
const changePassword = (oldPassword, newPassword) => {
  const token = authStorage.getToken();
  const headers = {
    "x-auth-token": token,
  };
  const data = {
    oldPassword: oldPassword,
    newPassword: newPassword,
  };
  return apiClient.put("/api/recovery/changePassword", data, { headers });
};
export default {
  requestDigits,
  verifyDigits,
  setNewPassword,
  changePassword,
};