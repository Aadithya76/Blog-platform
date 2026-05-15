import { useContext } from "react";

import { AuthContext } from "../context/AuthContext.jsx";

/**
 * Access the authentication context.
 * @returns {import("../context/AuthContext.jsx").AuthContext} Auth context.
 */
const useAuth = () => useContext(AuthContext);

export { useAuth };
