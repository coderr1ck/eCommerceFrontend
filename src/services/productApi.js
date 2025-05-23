import api from "./api";
// axios.defaults.withCredentials = true;
// Create an Axios instance with defaults
const prodApi = api.create({
   baseURL: 'https://dummyjson.com/', 
});

export default prodApi;
