import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { fetchPostById } from "../api/posts.js";
import CommentSection from "../components/CommentSection.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Format a date string for display.
 * @param {string} value Date value.
 * @returns {string} Formatted date string.
 */
const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

/**
 * Render the post detail page.
 * @returns {JSX.Element} Post detail component.
 */
const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    /**
     * Load the post from the API.
     * @returns {Promise<void>}
     */
    const loadPost = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetchPostById(id);
        setPost(response);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="animate-pulse rounded-xl bg-white p-6 shadow-card">
          <div className="h-8 w-3/4 rounded bg-gray-200" />
          <div className="mt-3 h-4 w-1/2 rounded bg-gray-200" />
          <div className="mt-6 h-4 w-full rounded bg-gray-200" />
          <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />
          <div className="mt-2 h-4 w-2/3 rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!post) {
    return <ErrorMessage message={error || "Post not found"} />;
  }

  const isOwner = user?.id === post.author?.id;

  return (
    <article className="mx-auto max-w-2xl space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-muted"
      >
        Back
      </button>
      <div className="rounded-xl bg-white p-8 shadow-card">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-primary">{post.title}</h1>
            <p className="mt-3 text-sm text-muted">
              {post.author?.username} · {formatDate(post.createdAt)}
            </p>
          </div>
          {isOwner ? (
            <Link
              to={`/posts/${post.id}/edit`}
              className="rounded-full border border-secondary px-4 py-2 text-sm text-secondary transition-transform hover:-translate-y-0.5"
            >
              Edit
            </Link>
          ) : null}
        </div>
        <div className="prose-content mt-6 whitespace-pre-wrap text-base text-text">
          {post.content}
        </div>
      </div>

      <CommentSection postId={id} />
    </article>
  );
};

export default PostDetail;
