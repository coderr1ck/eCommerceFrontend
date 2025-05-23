import api from "./api";
// axios.defaults.withCredentials = true;
// Create an Axios instance with defaults
const imgApi = api.create({
   baseURL: 'https://fakestoreapi.com/', 
});

export default imgApi;
