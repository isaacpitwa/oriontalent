import apiClient from "./client";

const getComments = (post_id) => {
    return apiClient.get(`/api/comments`, {
        post_id: post_id
    });
}

const getAuthorImage = (author_id) => {
    return apiClient.get(`/api/comments/get_author_info`, {
        author_id: author_id
    });
}

const postComment = (feed_id, comment, user_id) => {
    return apiClient.post(`/api/comments`, {
        author_id: user_id,
        feed_id: feed_id,
        comment: comment
    });
}

export default {
    getComments,
    postComment,
    getAuthorImage
}