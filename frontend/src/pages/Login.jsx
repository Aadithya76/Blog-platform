import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import ErrorMessage from "../components/ErrorMessage.jsx";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Validate login inputs.
 * @param {{ email: string, password: string }} values Form values.
 * @returns {string} Error message or empty string.
 */
const validateLogin = (values) => {
  if (!values.email || !values.email.includes("@")) {
    return "Enter a valid email address.";
  }

  if (!values.password || values.password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  return "";
};

/**
 * Render the login page.
 * @returns {JSX.Element} Login page component.
 */
const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error } = useAuth();
  const [values, setValues] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState("");

  /**
   * Handle form input changes.
   * @param {React.ChangeEvent<HTMLInputElement>} event Change event.
   * @returns {void}
   */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Handle login submission.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateLogin(values);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError("");
    const success = await login({
      email: values.email.trim(),
      password: values.password
    });

    if (success) {
      navigate("/");
    }
  };

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-card">
      <h1 className="font-serif text-3xl text-primary">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Login to continue.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted">Email</label>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-text outline-none ring-secondary/60 focus:ring-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted">Password</label>
          <input
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-text outline-none ring-secondary/60 focus:ring-2"
          />
        </div>
        <ErrorMessage message={formError || error} />
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-secondary px-6 py-2 text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        New here?{" "}
        <Link to="/register" className="font-semibold text-secondary">
          Create an account
        </Link>
      </p>
    </section>
  );
};

export default Login;
