import apiClient from "./client";

const getuser = (token) => {
    const headers ={
        'x-auth-token': token
    }
    return apiClient.get("/api/me", { headers });
}

export default {
    getuser
}