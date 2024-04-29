import apiClient from "./client";

const getLeaderboard = () => apiClient.get("/api/me/get-users-by-ranking");
export default {
    getLeaderboard
}