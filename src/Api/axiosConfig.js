import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://localhost:7076",
});

// Interceptor para agregar el token automáticamente a cada request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
