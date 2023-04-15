import apiClient from "./client";
// import { hashPassword } from "../util/hashing";

const signin = (email, password) => apiClient.post("/api/auth/signin", { email, password });

// const signin = async (email, password) => {
//     const hashedPassword = await hashPassword(password);
//     return apiClient.post("/api/auth/signin", { email, password: hashedPassword });
//   };

const signup = (email, password, location, fullname) => apiClient.post("/api/auth/signup", { email, password, location, fullname});

const sign = (profileData) => {
    console.log("profileData" + profileData.image.name);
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

const getuser = () => apiClient.get("/user");
// const signup = async (email, password) => {
//     const hashedPassword = await hashPassword(password);
//     return apiClient.post("/api/auth/signup", { email, password: hashedPassword });
// };

export default {
    signin,
    signup,
    getuser,
    sign
};