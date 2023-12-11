import apiClient from "../../api/client";
import categoriesApi from "../../api/categories";

jest.mock("../../api/client");

describe("categories API", () => {
    describe("getCategories", () => {
        it("should fetch categories successfully", async () => {
            const categories = ["category1", "category2"];
            apiClient.get.mockResolvedValue(categories);

            const response = await categoriesApi.getCategories();

            expect(apiClient.get).toHaveBeenCalledWith("/api/categories");
            expect(response).toEqual(categories);
        });

    });


    describe("updateCategories", () => {
        it("should update categories successfully", async () => {
            const email = "test@example.com";
            const categories = ["category1", "category2"];
            apiClient.post.mockResolvedValue();

            await categoriesApi.updateCategories(email, categories);

            expect(apiClient.post).toHaveBeenCalledWith("/api/categories", {
                email,
                categories,
            });
        });

    });
});
