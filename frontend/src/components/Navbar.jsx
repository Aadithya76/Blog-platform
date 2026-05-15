import React from "react";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../hooks/useAuth.js";

/**
 * Render the main navigation bar.
 * @returns {JSX.Element} Navbar component.
 */
const Navbar = () => {
  const { user, logout, loading } = useAuth();

  /**
   * Handle logout action.
   * @returns {Promise<void>}
   */
  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="text-lg font-semibold text-primary transition-colors hover:text-secondary"
        >
          Blog Platform
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-muted">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors ${isActive ? "text-primary" : "hover:text-primary"}`
            }
          >
            Home
          </NavLink>
          {user ? (
            <>
              <NavLink
                to="/posts/new"
                className={({ isActive }) =>
                  `transition-colors ${isActive ? "text-primary" : "hover:text-primary"}`
                }
              >
                New Post
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `transition-colors ${isActive ? "text-primary" : "hover:text-primary"}`
                }
              >
                Profile
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="rounded-full border border-secondary px-3 py-1 text-secondary transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `transition-colors ${isActive ? "text-primary" : "hover:text-primary"}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `transition-colors ${isActive ? "text-primary" : "hover:text-primary"}`
                }
              >
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
