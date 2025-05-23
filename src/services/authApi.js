import api from "./api";
// axios.defaults.withCredentials = true;
// Create an Axios instance with defaults
const authApi = api.create({
   baseURL: 'http://localhost:3000/', // Replace with your actual backend URL
   withCredentials: true,
});

export default authApi;
