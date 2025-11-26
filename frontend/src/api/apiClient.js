import axios from 'axios';

//This will work when proxy is uncommented
//const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

//const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://recipi.ap-south-1.elasticbeanstalk.com/api';



const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://cookingmania.onrender.com/api';






const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    
});

apiClient.interceptors.request.use(config => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

apiClient.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            console.error("401 Unauthorized: Token may be invalid or expired.");
        }
        return Promise.reject(error);
    }
);

export default apiClient;
