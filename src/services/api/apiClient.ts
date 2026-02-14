import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// Define base URL - in production, use environment variables
// e.g., import { API_URL } from '@env';
const API_URL = 'https://dummyjson.com';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request Interceptor
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // You can add auth tokens here from async storage or context
        // const token = await AsyncStorage.getItem('token');
        // if (token) {
        //    config.headers.Authorization = `Bearer ${token}`;
        // }

        console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
apiClient.interceptors.response.use(
    (response) => {
        console.log(`[Response] ${response.status} ${response.config.url}`);
        return response;
    },
    (error: AxiosError) => {
        // Centralized error handling
        const message = error.response ? `Error: ${error.response.status}` : error.message;
        console.error(`[API Error] ${message}`, error.response?.data);

        // Handle global errors e.g., 401 Unauthorized -> Logout
        if (error.response?.status === 401) {
            // trigger logout action
        }

        return Promise.reject(error.response?.data || error);
    }
);

export default apiClient;
