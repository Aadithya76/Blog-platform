import React, { createContext, useEffect, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";

import { fetchMe, loginUser, logoutUser, registerUser } from "../api/auth.js";
import { setAuthToken } from "../api/client.js";

const AuthContext = createContext(null);

/**
 * Decode a JWT and validate expiration.
 * @param {string} token JWT token.
 * @returns {{ id: number, username: string, email: string } | null} Decoded user or null.
 */
const decodeToken = (token) => {
  try {
    const decoded = jwtDecode(token);
    const isExpired = decoded.exp ? decoded.exp * 1000 < Date.now() : false;

    if (isExpired) {
      return null;
    }

    return {
      id: decoded.id,
      username: decoded.username,
      email: decoded.email
    };
  } catch (error) {
    return null;
  }
};

/**
 * Provide authentication context.
 * @param {{ children: React.ReactNode }} props Provider props.
 * @returns {JSX.Element} Provider component.
 */
const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("accessToken") || ""
  );
  const [refreshToken, setRefreshToken] = useState(
    () => localStorage.getItem("refreshToken") || ""
  );
  const [user, setUser] = useState(() => decodeToken(token));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      setUser(decodeToken(token));
      return;
    }

    setAuthToken(null);
    setUser(null);
  }, [token]);

  /**
   * Register and then login a user.
   * @param {{ username: string, email: string, password: string }} payload Registration payload.
   * @returns {Promise<boolean>} True when registration succeeds.
   */
  const register = async (payload) => {
    setLoading(true);
    setError("");

    try {
      await registerUser(payload);
      const loginResponse = await loginUser({
        email: payload.email,
        password: payload.password
      });

      localStorage.setItem("accessToken", loginResponse.accessToken);
      localStorage.setItem("refreshToken", loginResponse.refreshToken);
      setToken(loginResponse.accessToken);
      setRefreshToken(loginResponse.refreshToken);
      setUser(loginResponse.user);
      return true;
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Registration failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login a user and persist tokens.
   * @param {{ email: string, password: string }} payload Login payload.
   * @returns {Promise<boolean>} True when login succeeds.
   */
  const login = async (payload) => {
    setLoading(true);
    setError("");

    try {
      const response = await loginUser(payload);
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      setToken(response.accessToken);
      setRefreshToken(response.refreshToken);
      setUser(response.user);
      return true;
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout the current user.
   * @returns {Promise<void>}
   */
  const logout = async () => {
    setLoading(true);
    setError("");

    try {
      if (refreshToken) {
        await logoutUser(refreshToken);
      }
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Logout failed");
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setToken("");
      setRefreshToken("");
      setUser(null);
      setLoading(false);
    }
  };

  /**
   * Refresh user profile from API.
   * @returns {Promise<void>}
   */
  const refreshProfile = async () => {
    if (!token) {
      return;
    }

    try {
      const response = await fetchMe();
      setUser(response.user);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to fetch profile");
    }
  };

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      register,
      isAuthenticated: Boolean(user),
      loading,
      error,
      refreshProfile
    }),
    [user, token, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthContext, AuthProvider };
