import { apiClient } from "./client.js";

/**
 * Register a new user.
 * @param {{ username: string, email: string, password: string }} payload Registration details.
 * @returns {Promise<{ user: { id: number, username: string, email: string } }>} Registration response.
 */
const registerUser = async (payload) => {
  const response = await apiClient.post("/auth/register", payload);
  return response.data;
};

/**
 * Login and receive JWTs.
 * @param {{ email: string, password: string }} payload Login details.
 * @returns {Promise<{ accessToken: string, refreshToken: string, user: { id: number, username: string, email: string } }>} Login response.
 */
const loginUser = async (payload) => {
  const response = await apiClient.post("/auth/login", payload);
  return response.data;
};

/**
 * Logout the current user.
 * @param {string} refreshToken Refresh token to invalidate.
 * @returns {Promise<{ success: boolean }>} Logout response.
 */
const logoutUser = async (refreshToken) => {
  const response = await apiClient.post("/auth/logout", { refreshToken });
  return response.data;
};

/**
 * Fetch the current user profile.
 * @returns {Promise<{ user: { id: number, username: string, email: string } }>} User response.
 */
const fetchMe = async () => {
  const response = await apiClient.get("/auth/me");
  return response.data;
};

export { fetchMe, loginUser, logoutUser, registerUser };
