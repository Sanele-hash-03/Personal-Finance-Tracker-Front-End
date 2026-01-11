import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Ensure this is 5000, not 5173
});

// This part is crucial for the Dashboard to work after login
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;