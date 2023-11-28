import apiClient from "./client";
import authStorage from "../auth/storage"

const getNotifications = () => {
    const token = authStorage.getToken();

    const headers = {
        'x-auth-token': token,
    }

    return apiClient.get(`/api/notifications/all-notifications`, { headers });
}

export default {
    getNotifications,
}