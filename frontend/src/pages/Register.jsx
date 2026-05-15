import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import ErrorMessage from "../components/ErrorMessage.jsx";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Validate registration inputs.
 * @param {{ username: string, email: string, password: string }} values Form values.
 * @returns {string} Error message or empty string.
 */
const validateRegister = (values) => {
  if (!values.username || values.username.trim().length < 3) {
    return "Username must be at least 3 characters.";
  }

  if (!values.email || !values.email.includes("@")) {
    return "Enter a valid email address.";
  }

  if (!values.password || values.password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  return "";
};

/**
 * Render the registration page.
 * @returns {JSX.Element} Register page component.
 */
const Register = () => {
  const navigate = useNavigate();
  const { register, loading, error } = useAuth();
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: ""
  });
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
   * Handle registration submission.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateRegister(values);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError("");
    const success = await register({
      username: values.username.trim(),
      email: values.email.trim(),
      password: values.password
    });

    if (success) {
      navigate("/");
    }
  };

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-card">
      <h1 className="font-serif text-3xl text-primary">Create your account</h1>
      <p className="mt-2 text-sm text-muted">Join the blog community.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted">Username</label>
          <input
            name="username"
            value={values.username}
            onChange={handleChange}
            className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-text outline-none ring-secondary/60 focus:ring-2"
          />
        </div>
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
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-secondary">
          Login here
        </Link>
      </p>
    </section>
  );
};

export default Register;
