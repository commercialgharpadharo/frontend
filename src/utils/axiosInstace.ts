import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL, // Use NEXT_PUBLIC_BASE_URL if available, otherwise use BASE_URL from env.local
    withCredentials: true, // Ensures cookies (including auth tokens) are sent with requests
});

api.interceptors.response.use(
    (response) => response, // If response is successful, return it
    (error) => {
        if (error.response?.status === 401) {
            if (typeof window !== "undefined") {
                window.location.href = "/login"; // Redirect to login page if unauthorized
            }
        }
        return Promise.reject(error);
    }
);

export default api;

