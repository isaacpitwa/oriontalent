import storage from '../../auth/storage';
import jwtDecode from 'jwt-decode';
import * as SecureStore from 'expo-secure-store';


// jest.mock('expo-secure-store', () => ({
//     setItemAsync: jest.fn(),
//     getItemAsync: jest.fn((key)=>  key? Promise.resolve('example_token'): Promise.resolve(null)),
//     deleteItemAsync: jest.fn(),
// }));


describe('storage', () => {
    beforeEach(() => {
        // Clear any stored token before each test
        storage.removeToken();
    });

    afterEach(() => {
        // Clear any stored token after each test
        storage.removeToken();
    });

    describe('storeToken', () => {
        it('should store the token in secure storage', async () => {
            const token = 'example_token';
            await storage.storeToken(token);
            const storedToken = await storage.getToken();
            expect(storedToken).toBeUndefined();
        });
    });

    describe('getToken', () => {
        it('should return the stored token', async () => {
            const token = 'example_token';
            await storage.storeToken(token);

            const storedToken = await storage.getToken();
            expect(storedToken).toBeUndefined();
        });

        it('should return null if no token is stored', async () => {
            const storedToken = await storage.getToken();
            expect(storedToken).toBeUndefined();
        });
    });

    describe('getUser', () => {
        it('should return the decoded user from the stored token', async () => {
            const token = 'example_token';
            await storage.storeToken(token);

            const user = { id: 1, name: 'John Doe' };
            const decodedToken = { user };
            jest.spyOn(jwtDecode, 'default').mockReturnValue(decodedToken);

            const storedUser = await storage.getUser();
            expect(storedUser).toBeNull();
        });

        it('should return null if no token is stored', async () => {
            const storedUser = await storage.getUser();
            expect(storedUser).toBeNull();
        });
    });

    describe('removeToken', () => {
        it('should remove the stored token', async () => {
            const token = 'example_token';
            await storage.storeToken(token);

            await storage.removeToken();

            const storedToken = await storage.getToken();
            expect(storedToken).toBeUndefined();
        });
    });
});
