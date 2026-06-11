import axios from 'axios';

// baseURL mein /api add kiya hai taaki humare server.js ke routes se match kare
const api = axios.create({ 
  baseURL: 'http://localhost:5000/' 
});

// Request mein token add karein
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;