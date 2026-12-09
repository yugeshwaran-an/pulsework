import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:20000",
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    console.log("Token available:", !!token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default API;
