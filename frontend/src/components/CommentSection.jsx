import React, { useEffect, useState } from "react";

import { addComment, deleteComment, fetchComments } from "../api/comments.js";
import { useAuth } from "../hooks/useAuth.js";
import ErrorMessage from "./ErrorMessage.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

/**
 * Format a date string for display.
 * @param {string} value Date value.
 * @returns {string} Formatted date string.
 */
const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

/**
 * Render a comment section for a post.
 * @param {{ postId: number|string }} props Component props.
 * @returns {JSX.Element} Comment section component.
 */
const CommentSection = ({ postId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  /**
   * Load comments from the API.
   * @returns {Promise<void>}
   */
  const loadComments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchComments(postId);
      setComments(response.comments || []);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load comments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, [postId]);

  /**
   * Submit a new comment.
   * @returns {Promise<void>}
   */
  const handleSubmit = async () => {
    if (!content.trim()) {
      setError("Comment cannot be empty");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await addComment(postId, { content: content.trim() });
      setComments((prev) => [response.comment, ...prev]);
      setContent("");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to add comment");
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Delete a comment owned by the user.
   * @param {number} commentId Comment id.
   * @returns {Promise<void>}
   */
  const handleDelete = async (commentId) => {
    setSubmitting(true);
    setError("");

    try {
      await deleteComment(postId, commentId);
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to delete comment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-10 border-t border-gray-200 pt-6">
      <h3 className="font-serif text-xl text-primary">Comments</h3>
      {loading ? (
        <div className="mt-4">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="rounded-xl bg-white p-4 shadow-card">
              <p className="text-sm text-muted">
                {comment.author?.username} · {formatDate(comment.createdAt)}
              </p>
              <p className="mt-2 text-sm text-text">{comment.content}</p>
              {user?.id === comment.authorId ? (
                <button
                  type="button"
                  onClick={() => handleDelete(comment.id)}
                  className="mt-3 text-xs font-semibold text-secondary"
                >
                  Delete
                </button>
              ) : null}
            </div>
          ))}
          {!comments.length && (
            <p className="text-sm text-muted">No comments yet.</p>
          )}
        </div>
      )}

      <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
        <label className="block text-sm font-medium text-muted">Add a comment</label>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={4}
          disabled={!user || submitting}
          className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-text outline-none ring-secondary/60 focus:ring-2 disabled:bg-gray-100"
          placeholder={
            user ? "Share your thoughts..." : "Login to add a comment"
          }
        />
        <ErrorMessage message={error} />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!user || submitting}
          className="mt-3 rounded-full bg-secondary px-4 py-2 text-sm text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {submitting ? "Posting..." : "Post Comment"}
        </button>
      </div>
    </section>
  );
};

export default CommentSection;
