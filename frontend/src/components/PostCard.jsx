import React from "react";
import { Link } from "react-router-dom";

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
 * Render a post card summary.
 * @param {{ post: { id: number, title: string, snippet: string, authorName: string, createdAt: string, commentCount: number } }} props Component props.
 * @returns {JSX.Element} Post card component.
 */
const PostCard = ({ post }) => (
  <Link
    to={`/posts/${post.id}`}
    className="block rounded-xl border border-gray-100 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:bg-gray-100/60"
  >
    <h2 className="font-serif text-2xl text-primary">{post.title}</h2>
    <p className="mt-2 text-sm text-muted">
      {post.authorName} · {formatDate(post.createdAt)} · {post.commentCount} comments
    </p>
    <p className="mt-4 text-sm text-text">{post.snippet}...</p>
  </Link>
);

export default PostCard;
