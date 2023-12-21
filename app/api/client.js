import { create } from 'apisauce'

import authStorage from '../auth/storage'
import cache from '../util/caching'

<<<<<<< HEAD
const API_URL = 'http://192.168.1.147:3000';
=======
import settings from '../config/settings'
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09

const apiClient = create({
    baseURL: settings.apiUrl,
});

const get = apiClient.get;

apiClient.addAsyncRequestTransform( async (request) => {
    const token = await authStorage.getToken();
    if (!token) return;
    request.headers['x-auth-token'] = token;
});

apiClient.get = async (url, params, axiosConfig) => {
    const response = await get(url, params, axiosConfig);

    if (response.ok) {
        cache.store(url, response.data);
        return response;
    } 

    const data = await cache.get(url);
    return data ? { ok: true, data } : response;
};

export default apiClient;