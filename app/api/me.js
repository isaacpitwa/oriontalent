import apiClient from "./client";
import authStorage from "../auth/storage"

const getuser = (token, user) => {
    const headers = {
        'x-auth-token': token
    }
    const data = { 
        user: user
    }
<<<<<<< HEAD
    return apiClient.post("/api/me",  data, { headers });
=======
    return apiClient.post("/api/me/get-my-data",  data, { headers });
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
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