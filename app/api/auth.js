import apiClient from "./client";
// import { hashPassword } from "../util/hashing";

const signin = ({email, password}) => apiClient.post("/api/auth/signin", { email, password });

const signup = (profileData) => {
    const data = new FormData();
    data.append("email", profileData.email);
    data.append("password", profileData.password);
    data.append("location", profileData.location);
    data.append("fullname", profileData.fullname);
    data.append("image", {
        name: `profile_image_${profileData.email}`,
        type: 'image/jpeg',
        uri: profileData.image
    });
    const headers = {
        'Content-Type': 'multipart/form-data'
    }
    // return apiClient.post("/api/auth/signup", data, {
    //     onUploadProgress: progress => onUploadProgress(progress.loaded / progress.total)
    // });
    return apiClient.post("/api/auth/signup", data, { headers });
}

<<<<<<< HEAD
const usernameExist = (username) =>{
console.log(username)
  return apiClient.post("/api/username/search", {username});
}


export default {
  signin,
  signup,
  usernameExist
=======


export default {
    signin,
    signup
>>>>>>> e2b01b916a89f7daa3ca49441a09fb18f8406e09
};