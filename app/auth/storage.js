import * as SecureStorage from 'expo-secure-store';
import jwtDecode from 'jwt-decode';

const key = '97e1c586e3f0bb231c4ec199c84f6151ed0b8d3d09b79342b4a96a35386643d6';

const storeToken = async (authToken) => {
    try {
        await SecureStorage.setItemAsync(key, authToken);
    } catch (error) {
        console.log('Error storing the auth token', error);
    }
};

const getToken = async () => {
    try {
        const token = await SecureStorage.getItemAsync(key);
        return token;
    } catch (error) {
        console.log('Error getting the auth token', error);
    }
};

const getUser = async () => {
    const token = await getToken();
    return token ? jwtDecode(token) : null;
};

const removeToken = async () => {
    try {
        await SecureStorage.deleteItemAsync(key);
    } catch (error) {
        console.log('Error removing the auth token', error);
    }
};

export default {
    getToken,
    getUser,
    removeToken,
    storeToken,
};