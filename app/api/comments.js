import apiClient from "./client";

const getComments = (post_id) => {
    return apiClient.get(`/api/comments/`, {
        post_id: post_id
    });
}

const postComment = (post_id, comment) => {
    return apiClient.post(`/api/comments`, {
        post_id: post_id,
        comment: comment
    });
}

export default {
    getComments,
    postComment
}