import axios from "axios";

const apiBaseUrl =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json"
  }
});

/**
 * Set the Authorization header for future API requests.
 * @param {string | null} token JWT access token.
 * @returns {void}
 */
const setAuthToken = (token) => {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete apiClient.defaults.headers.common.Authorization;
};

export { apiClient, setAuthToken };
