import axios from 'axios';
// axios.defaults.withCredentials = true;
// Create an Axios instance with defaults
const api = axios.create({
  baseURL: 'https://fakestoreapi.com/', // Replace with your actual backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
