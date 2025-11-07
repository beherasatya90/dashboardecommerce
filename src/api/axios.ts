import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/config";

// Create axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - Add auth token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get("EMP_authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - clear cookies and redirect to login
      Cookies.remove("EMP_authToken");
      Cookies.remove("EMP_name");
      Cookies.remove("EMP_CurrentID");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default apiClient;

