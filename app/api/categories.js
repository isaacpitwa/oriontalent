import apiClient from "./client";

const getCategories = () => apiClient.get("/api/categories");

const updateCategories = ( email, categories ) => apiClient.post("/api/categories", { email, categories });

export default {
    getCategories,
    updateCategories
}