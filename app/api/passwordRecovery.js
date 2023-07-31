import apiClient from "./client"

const requestDigits = (email) => apiClient.post("/api/recovery/requestdigits", { email });

const verifyDigits = (email, digits) => apiClient.post("/api/recovery/verifydigits", { email, digits });

const setNewPassword = (email, password) => apiClient.post("/api/recovery/resetpassword", { email, password });
export default {
    requestDigits,
    verifyDigits,
    setNewPassword
}