import apiClient from "./client";
import authStorage from "../auth/storage"

const getuser = (user) => {

    const token = authStorage.getToken();

    const headers = {
        'x-auth-token': token
    }
    const data = { 
        user: user
    }
    return apiClient.get("/api/me", { headers }, data);
}

export default {
    getuser
}