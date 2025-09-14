import axios from 'axios';
import { setToken, removeToken } from '../utils/auth';

// const API_URL = 'http://localhost:8080/api/auth';
const API_URL = import.meta.env.VITE_AUTH_API_URL;


const authAPI = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const authService = {
    // User login
    login: async (username, password) => {
        try {
            const response = await authAPI.post('/signin', {
                username,
                password,
            });

            if (response.data.token) {
                setToken(response.data.token);
            }

            return response.data;
        } catch (error) {
            throw error.response?.data || 'Login failed';
        }
    },

    // User registration
    register: async (username, email, password) => {
        try {
            const response = await authAPI.post('/signup', {
                username,
                email,
                password,
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || 'Registration failed';
        }
    },

    // User logout
    logout: () => {
        removeToken();
    },
};

