import axios from 'axios';
// axios.defaults.withCredentials = true;
// Create an Axios instance with defaults
const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
