import apiClient from "./client";
import authStorage from "../auth/storage";

const getuser = (token, user) => {
  const headers = {
    "x-auth-token": token,
  };
  const data = {
    user: user,
  };
  return apiClient.post("/api/me/get-my-data", data, { headers });
};
const updateProfile = (user) => {
  const token = authStorage.getToken();
  const headers = {
    "x-auth-token": token,
  };
  const data = {
    user: user,
  };
  return apiClient.put("/api/me/updateDetails", data, { headers });
};
const updateProfileImage = (user) => {
  const token = authStorage.getToken();
  const data = new FormData();
  data.append("image", {
    name: `profile_image_${user.email}`,
    type: 'image/jpeg',
    uri: user.image
  });
  const headers = {
    'Content-Type': 'multipart/form-data',
    "x-auth-token": token,
  }

  return apiClient.put("/api/me/updateProfile", data, { headers });
};

const getMyposts = (user) => {
  const token = authStorage.getToken();
  const headers = {
    "x-auth-token": token,
  };
  const data = {
    user: user,
  };

  return apiClient.get("/api/feed/userposts", data, { headers });
};

const toogleIsCreator = () => {
  const token = authStorage.getToken();
  const headers = {
    "x-auth-token": token,
  };
  return apiClient.put("/api/me/toogleCreator", {}, { headers });
};

const getProfile = (id)=>{
  const token = authStorage.getToken();
  const headers = {
    "x-auth-token": token,
  };
  return apiClient.get(`/api/profile/${id}`, { headers });
}
export default {
  getuser,
  getMyposts,
  updateProfile,
  updateProfileImage,
  toogleIsCreator,
  getProfile,
};
