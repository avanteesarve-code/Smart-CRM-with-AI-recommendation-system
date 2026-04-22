import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000", // 👈 NO /api here
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically (for protected routes)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("smartcrm_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;