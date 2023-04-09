import apiClient from "./client";
// import { hashPassword } from "../util/hashing";

const signin = (email, password) => apiClient.post("/api/auth/signin", { email, password });

// const signin = async (email, password) => {
//     const hashedPassword = await hashPassword(password);
//     return apiClient.post("/api/auth/signin", { email, password: hashedPassword });
//   };

const signup = (email, password, location, fullname) => apiClient.post("/api/auth/signup", { email, password, location, fullname});
const getuser = () => apiClient.get("/user");
// const signup = async (email, password) => {
//     const hashedPassword = await hashPassword(password);
//     return apiClient.post("/api/auth/signup", { email, password: hashedPassword });
// };

export default {
    signin,
    signup,
    getuser
};