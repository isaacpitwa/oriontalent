import apiClient from "./client";

const isFollowing = (follower_id, following_id) => { 
    return apiClient.post(`/api/follow/get`, {
        follower_id: follower_id,
        following_id: following_id
    });
}    

const followAction = (follower_id, following_id, actionType) => {
    return apiClient.post(`/api/follow`, {
        follower_id: follower_id,
        following_id: following_id,
        actionType: actionType
    });
}

export default {
    isFollowing,
    followAction
}

