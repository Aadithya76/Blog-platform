import React from "react";

/**
 * Render a loading spinner.
 * @returns {JSX.Element} Spinner component.
 */
const LoadingSpinner = () => (
  <div className="flex items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
  </div>
);

export default LoadingSpinner;
