import followsApi from "../../api/follows";
import apiClient from "../../api/client";

describe("follows API", () => {
    describe("isFollowing", () => {
        it("should return true if the follower is following the following user", async () => {
            const followerId = 1;
            const followingId = 2;
            apiClient.post = jest.fn().mockResolvedValue({ data: true });

            // Act
            const result = await followsApi.isFollowing(followerId, followingId);

            // Assert
            expect(apiClient.post).toHaveBeenCalledWith("/api/follow/get", {
                follower_id: followerId, following_id: followingId
            });
            expect(result).toEqual({ data: true });
        });

        it("should return false if the follower is not following the following user", async () => {
            // Arrange
            const followerId = 1;
            const followingId = 2;
            apiClient.post = jest.fn().mockResolvedValue({ data: false });

            // Act
            const result = await followsApi.isFollowing(followerId, followingId);

            // Assert
            expect(apiClient.post).toHaveBeenCalledWith("/api/follow/get", {
                follower_id: followerId, following_id: followingId,
            });
            expect(result).toEqual({ data: false });
        });
    });

    describe("followAction", () => {
        it("should follow the user if actionType is 'follow'", async () => {
            // Arrange
            const followerId = 1;
            const followingId = 2;
            const actionType = "follow";
            apiClient.post = jest.fn().mockResolvedValue({ data: true });

            // Act
            const result = await followsApi.followAction(
                followerId,
                followingId,
                actionType
            );

            // Assert
            expect(apiClient.post).toHaveBeenCalledWith("/api/follow", {
                follower_id: followerId,
                following_id: followingId,
                actionType: actionType,
            });
            expect(result).toEqual({ data: true });
        });

        it("should unfollow the user if actionType is 'unfollow'", async () => {
            // Arrange
            const followerId = 1;
            const followingId = 2;
            const actionType = "unfollow";
            apiClient.post = jest.fn().mockResolvedValue({ data: true });

            // Act
            const result = await followsApi.followAction(
                followerId,
                followingId,
                actionType
            );

            // Assert
            expect(apiClient.post).toHaveBeenCalledWith("/api/follow", {
                follower_id: followerId,
                following_id: followingId,
                actionType: actionType,
            });
            expect(result).toEqual({ data: true });
        });
    });
});
