import apiClient from '../../api/client';
import authStorage from '../../auth/storage';
import myApi  from '../../api/me';

jest.mock('../../api/client');
jest.mock('../../auth/storage');

describe('getMyposts', () => {
  it('should call apiClient.get with the correct parameters', async () => {
    const user = 'testUser';
    const token = 'testToken';
    const headers = {
      'x-auth-token': token
    };
    const data = {
      user: user
    };

    authStorage.getToken.mockReturnValue(token);

    await myApi.getMyposts(user);

    expect(apiClient.get).toHaveBeenCalledWith('/api/feed/userposts', data, { headers });
  });

  it('should call apiClient.get with the correct parameters for getuser', async () => {
    const user = 'testUser';
    const token = 'testToken';
    const headers = {
      'x-auth-token': token
    };
    const data = {
      user: user
    };

    authStorage.getToken.mockReturnValue(token);

    await myApi.getuser(token, user);

    expect(apiClient.get).toHaveBeenCalledWith('/api/feed/userposts', data, { headers });
  });

});
