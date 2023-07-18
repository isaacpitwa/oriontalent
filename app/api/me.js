import apiClient from "./client";
import authStorage from "../auth/storage"

const getuser = (token, user) => {
    console.log("TOKEN", token);
    const headers = {
        'x-auth-token': token
    }
    const data = { 
        user: user
    }
    return apiClient.get("/api/me",  data, { headers });
}

export default {
    getuser
}