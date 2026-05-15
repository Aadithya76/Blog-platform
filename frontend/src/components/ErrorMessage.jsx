import React from "react";

/**
 * Render an error message block.
 * @param {{ message?: string }} props Component props.
 * @returns {JSX.Element | null} Error component.
 */
const ErrorMessage = ({ message }) => {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-secondary">{message}</p>;
};

export default ErrorMessage;
