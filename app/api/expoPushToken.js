import apiClient from "./client";
import authStorage from "../auth/storage"

const registerPushToken = (expoPushToken, user_id) => {
    console.log("API:Registering for push notifications");
    const token = authStorage.getToken();
    const headers = {
        'x-auth-token': token
    }
    const data = {
        expoPushToken: expoPushToken,
        user_id: user_id
    }
    console.log("API:Token Data", JSON.stringify(data));
    return apiClient.post(`/api/expotoken/register`, data, { headers })
}

export default {
    registerPushToken
}