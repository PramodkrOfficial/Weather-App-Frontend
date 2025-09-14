import axios from 'axios';
import { getToken } from '../utils/auth';

// const API_URL = 'http://localhost:8080/api/weather';
const API_URL = import.meta.env.VITE_WEATHER_API_URL;


const weatherAPI = axios.create({
    baseURL: API_URL,
});

weatherAPI.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


export const weatherService = {
    getCurrentWeather: async (city) => {
        try {
            const response = await weatherAPI.get("/current", {
                params: { city },
            });

            const data = response.data;

            // Normalize shape so React always gets consistent keys
            return {
                city: data.name || data.city || city,
                country: data.sys?.country || data.country || "",
                temperature: data.main?.temp ?? data.temperature ?? null,
                humidity: data.main?.humidity ?? data.humidity ?? null,
                windSpeed: data.wind?.speed ?? data.windSpeed ?? null,
                weatherDescription:
                    data.weather?.[0]?.description ||
                    data.weatherDescription ||
                    "Not available",
            };
        } catch (error) {
            throw error.response?.data || "Failed to fetch weather data";
        }
    },
};

