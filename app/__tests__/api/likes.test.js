import likesApi from "../../api/likes";
import apiClient from "../../api/client";

describe("likeAction", () => {
    it("should send a POST request to the server with the correct parameters", () => {
        const author_id = "author123";
        const feed_id = "feed123";
        const user_id = "user123";

        // Mock the apiClient.post method
        apiClient.post = jest.fn();

        // Call the likeAction function
        likesApi.likeAction(author_id, feed_id, user_id);

        // Check if the apiClient.post method was called with the correct parameters
        expect(apiClient.post).toHaveBeenCalledWith("/api/likes", {
            author_id,
            feed_id,
            user_id,
        });
    });
});

describe("getLikes", () => {
    it("should send a GET request to the server with the correct parameters", () => {
        const author_id = "author123";
        const feed_id = "feed123";
        const user_id = "user123";

        // Mock the apiClient.get method
        apiClient.get = jest.fn();

        // Call the getLikes function
        likesApi.getLikes(author_id, feed_id, user_id);

        // Check if the apiClient.get method was called with the correct parameters
        expect(apiClient.get).toHaveBeenCalledWith("/api/likes", {
                author_id,
                feed_id,
                user_id,
        });
    });
});
