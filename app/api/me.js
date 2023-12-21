import apiClient from "./client";
import authStorage from "../auth/storage"

const getuser = (token, user) => {
    const headers = {
        'x-auth-token': token
    }
    const data = { 
        user: user
    }
    return apiClient.post("/api/me/get-my-data",  data, { headers });
}

const getMyposts = (user) => {
    const token = authStorage.getToken();
    const headers = {
        'x-auth-token': token
    }
    const data = { 
        user: user
    }

    return apiClient.get("/api/feed/userposts",  data, { headers });
}
export default {
    getuser,
    getMyposts
}