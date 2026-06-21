import axios from "axios";

// Single shared Axios instance so every page calls the API the same way.
// VITE_API_URL is set in the frontend's .env file (see .env.example).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Before every request, attach the JWT token (if we have one) so the
// backend's `protect` middleware can identify who is calling.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("bookhaven_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend ever responds 401 (expired/invalid token), log the user out
// locally so the UI doesn't keep pretending they're still signed in.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("bookhaven_token");
      localStorage.removeItem("bookhaven_user");
    }
    return Promise.reject(error);
  }
);

export default api;
