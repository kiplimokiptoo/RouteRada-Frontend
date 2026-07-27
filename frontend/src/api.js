import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
});

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("routeRadaToken", token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem("routeRadaToken");
    delete api.defaults.headers.common.Authorization;
  }
};

const savedToken = localStorage.getItem("routeRadaToken");

if (savedToken) {
  api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
}

export default api;
