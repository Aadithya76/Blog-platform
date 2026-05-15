import React, { useState } from "react";

import ErrorMessage from "./ErrorMessage.jsx";

/**
 * Validate post form inputs.
 * @param {{ title: string, content: string }} values Form values.
 * @returns {string} Error message or empty string.
 */
const validatePost = (values) => {
  if (!values.title || values.title.trim().length < 3) {
    return "Title must be at least 3 characters.";
  }

  if (!values.content || values.content.trim().length < 10) {
    return "Content must be at least 10 characters.";
  }

  return "";
};

/**
 * Render a post creation/edit form.
 * @param {{ initialValues?: { title: string, content: string }, onSubmit: Function, loading: boolean, error: string, submitLabel: string }} props Component props.
 * @returns {JSX.Element} Post form component.
 */
const PostForm = ({
  initialValues = { title: "", content: "" },
  onSubmit,
  loading,
  error,
  submitLabel
}) => {
  const [values, setValues] = useState(initialValues);
  const [formError, setFormError] = useState("");

  /**
   * Handle input changes.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} event Change event.
   * @returns {void}
   */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Handle form submission.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validatePost(values);

    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError("");
    await onSubmit({
      title: values.title.trim(),
      content: values.content.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-muted">Title</label>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-text outline-none ring-secondary/60 focus:ring-2"
          placeholder="Give your story a headline"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-muted">Content</label>
        <textarea
          name="content"
          value={values.content}
          onChange={handleChange}
          rows={12}
          className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-text outline-none ring-secondary/60 focus:ring-2"
          placeholder="Write in Markdown..."
        />
      </div>
      <ErrorMessage message={formError || error} />
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-secondary px-6 py-2 text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default PostForm;
