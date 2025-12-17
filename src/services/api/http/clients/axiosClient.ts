import axios from "axios";

// Axios instance
const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // backend URL in .env
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // send cookies if backend sets auth cookies
});

// Request interceptor (attach token if available)
axiosClient.interceptors.request.use(
  (config) => {
    // NextAuth stores token in session/cookie, or use localStorage if needed
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor (global error handling)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);

export default axiosClient;
