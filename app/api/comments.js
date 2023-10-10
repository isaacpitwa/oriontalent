import apiClient from "./client";

const getComments = (post_id) => {
    return apiClient.get(`/api/comments`, {
        post_id: post_id
    });
}

const postComment = (feed_id, comment, user_id) => {
    return apiClient.post(`/api/comments`, {
        feed_id: feed_id,
        comment: comment
    });
}

export default {
    getComments,
    postComment
}