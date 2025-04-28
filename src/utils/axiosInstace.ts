import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL,
    withCredentials: true,
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log(error.response)
        if (error.response?.status === 401 || error.response?.status === 403) {
            if (typeof window !== "undefined") {
                // const currentUrl = window.location.href;
                // window.location.href = `/login`;
                
            }
        }
        return Promise.reject(error);
    }
);

export default api;

