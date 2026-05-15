import React from "react";

/**
 * Render pagination controls.
 * @param {{ page: number, totalPages: number, onPageChange: Function }} props Component props.
 * @returns {JSX.Element} Pagination component.
 */
const Pagination = ({ page, totalPages, onPageChange }) => (
  <div className="mt-8 flex items-center justify-between">
    <button
      type="button"
      disabled={page <= 1}
      onClick={() => onPageChange(page - 1)}
      className="rounded-full border border-gray-200 px-4 py-2 text-sm text-muted transition-transform hover:-translate-y-0.5 disabled:opacity-50"
    >
      Previous
    </button>
    <span className="text-sm text-muted">
      Page {page} of {totalPages}
    </span>
    <button
      type="button"
      disabled={page >= totalPages}
      onClick={() => onPageChange(page + 1)}
      className="rounded-full border border-gray-200 px-4 py-2 text-sm text-muted transition-transform hover:-translate-y-0.5 disabled:opacity-50"
    >
      Next
    </button>
  </div>
);

export default Pagination;
