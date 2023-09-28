import apiClient from "./client"

const likeAction = (author_id, feed_id, user_id) => {
    return apiClient.post(`/api/likes`, {
        author_id: author_id,
        user_id: user_id,
        feed_id: feed_id
    });
}

const getLikes = (author_id, feed_id, user_id) => {
    return apiClient.get(`/api/likes`, {
        author_id: author_id,
        user_id: user_id,
        feed_id: feed_id
    });
}

export default {
    likeAction,
    getLikes
}