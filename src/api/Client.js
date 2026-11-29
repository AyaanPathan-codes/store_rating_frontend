import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// an expired/invalid token on a normal request means "log in again"
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthCall = err.config?.url?.startsWith("/auth/login") || err.config?.url?.startsWith("/auth/signup");
    if (err.response?.status === 401 && !isAuthCall && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      if (!window.location.pathname.startsWith("/login")) window.location.assign("/login");
    }
    return Promise.reject(err);
  }
);

// turns any axios error into { message, fields } so forms can show field-level errors
export function apiError(err) {
  if (!err.response) {
    return { message: "Cannot reach the server. Is the API running?", fields: {} };
  }
  const data = err.response.data || {};
  const fields = {};
  (data.errors || []).forEach((e) => {
    if (e.field && !fields[e.field]) fields[e.field] = e.message;
  });
  return { message: data.message || "Something went wrong", fields };
}

export default api;