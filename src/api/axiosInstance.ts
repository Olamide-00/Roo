import axios from "axios";
import { useDataStore } from "../store/useData.store";

const API_BASE_URL = "https://chattie-backend-5y3y.onrender.com/api/v1";
// const API_BASE_URL = "https://8a0fd17f2118.ngrok-free.app/api/v1";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

//Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = useDataStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//Response interceptor (handle errors globally!)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      console.warn("⚠️ Token expired or invalid, logging out...");
      useDataStore.getState().actions.resetState();
    }
    console.error("API Error:", error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
