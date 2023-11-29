import geoLocation from "../../api/geoLocation";
import apiClient from "../../api/client";

describe("geoLocation", () => {
    describe("getGeoLocations", () => {
        it("should fetch geo locations based on latitude and longitude", async () => {
            // Mock the apiClient's get method
            apiClient.get = jest.fn().mockResolvedValue({ data: "mocked data" });

            const latitude = 123.456;
            const longitude = 789.012;

            // Call the getGeoLocations function
            const result = await geoLocation.getGeoLocations(latitude, longitude);

            // Check if the apiClient's get method was called with the correct parameters
            expect(apiClient.get).toHaveBeenCalledWith("/api/location", {
                latitude, longitude,
            });

            // Check if the result is the mocked data
            expect(result).toEqual({data: "mocked data"});
        });
    });

    describe("searchLocations", () => {
        it("should search for locations based on query", async () => {
            // Mock the apiClient's get method
            apiClient.post = jest.fn().mockResolvedValue({ data: "mocked data" });

            const query = "New York";

            // Call the searchLocations function
            const result = await geoLocation.searchLocations(query);

            // Check if the apiClient's get method was called with the correct parameters
            expect(apiClient.post).toHaveBeenCalledWith("/api/location/search", { query });

            // Check if the result is the mocked data
            expect(result).toEqual({ data: "mocked data" });
        });
    });
});
