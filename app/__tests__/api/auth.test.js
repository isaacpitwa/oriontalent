// __tests__/api/client.test.js

import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../api/client';

describe('apiClient', () => {
  const mock = new MockAdapter(apiClient.axiosInstance);

  afterEach(() => {
    mock.reset();
  });

  it('should make a successful signin request', async () => {
    mock
      .onPost('/api/auth/signin')
      .reply(200, "success");
    const response = await apiClient.post("/api/auth/signin",{
      email: 'test@example.com',
      password: 'testpassword',
    });
    expect(response.status).toEqual(200);
  });

  it('should make a successful signup request', async () => {
    const mockedUserData = {
      email: 'test@example.com',
      password: 'testpassword',
      location: 'Test City',
      fullname: 'John Doe',
      image: 'path/to/image.jpg',
    };

    mock
      .onPost('/api/auth/signup')
      .reply(200, "success");
    const response = await apiClient.post('/api/auth/signup',mockedUserData);
    expect(response.data).toEqual("success");
  });
});
