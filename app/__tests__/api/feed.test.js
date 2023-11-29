import feedApi from "../../api/feed"
import apiClient from "../../api/client"
import FormData from 'form-data';

describe("createFeed", () => {
    it("should create a new feed", async () => {
        const feedData = {
            content: "Test content",
            location: "Test location",
            categories: "Test category",
            images: [],
            author: "Test author",
        }
        const formData = new FormData();
        formData.append("content", feedData.content);
        formData.append("location", feedData.location);
        formData.append("categories", feedData.categories);
        formData.append("author", feedData.author);
        feedData.images.forEach((image, index) => {
            formData.append("images", {
                name: `image_${index}`,
                type: 'image/jpeg',
                uri: image
            });
        });
        apiClient.post = jest.fn().mockResolvedValue({ data: {...feedData } })
        const response = await feedApi.createFeed(feedData)
        // expect(apiClient.post).toHaveBeenCalledWith("/api/feed", formData)
        expect(response).toEqual({data: {...feedData}})
    })
})

describe("getFeeds", () => {
    it("should get all feeds", async () => {
        const feeds = [
            // Provide some example feeds for testing
        ]
        apiClient.get = jest.fn().mockResolvedValue({ data: feeds })

        const response = await feedApi.getFeeds()

        expect(apiClient.get).toHaveBeenCalledWith("/api/feed", { headers: { "x-auth-token": { "_A": null, "_x": 0, "_y": 0, "_z": null, }, } })

        expect(response).toEqual({ "data": feeds })
    })
})
