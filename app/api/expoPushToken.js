import apiClient from "./client";
import authStorage from "../auth/storage"

const registerPushToken = (expoPushToken, user_id) => {
    
    const token = authStorage.getToken();
    const headers = {
        'x-auth-token': token
    }
    const data = {
        expoPushToken: expoPushToken,
        user_id: user_id
    }

    return apiClient.post(`/api/expotoken/register`, data, { headers })
}

export default {
    registerPushToken
}