import apiClient from "./client"
import authStorage from "../auth/storage"
import FormData from 'form-data';


const createFeed = (
    feedData
) => {
    const token = authStorage.getToken();
    const headers = {
        'x-auth-token': token,
        'Content-Type': 'multipart/form-data'
    }

    const data = new FormData();
    data.append("content", feedData.content);
    data.append("location", feedData.location);
    data.append("categories", feedData.categories);
    data.append("author", feedData.author);
    feedData.images.forEach((image, index) => {
        data.append("images", {
            name: `image_${index}`,
            type: 'image/jpeg',
            uri: image
        });
    }); 
    return apiClient.post("/api/feed", data, { headers });
}

const getFeeds = () => {
    const token = authStorage.getToken();

    const headers = {
        'x-auth-token': token,
    }

    return apiClient.get("/api/feed", { headers });
}

const getUserPosts = (user) => {
    const token = authStorage.getToken();

    const headers = {
        'x-auth-token': token,
    }

    return apiClient.get(`/api/feed/userposts?user=${user}`, { headers });

}

export default {
    createFeed,
    getFeeds,
    getUserPosts
}