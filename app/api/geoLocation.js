import apiClient from "./client";

const getGeoLocations = (latitude, longitude) => {
    return apiClient.get(`/api/location`, {
        latitude: latitude,
        longitude: longitude
    });
}

const searchLocations = (query) => {
    return apiClient.post(`/api/location/search`, {
        query: query
    });
}

export default {
    getGeoLocations,
    searchLocations
};