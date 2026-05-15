import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createPost } from "../api/posts.js";
import PostForm from "../components/PostForm.jsx";

/**
 * Render the create post page.
 * @returns {JSX.Element} Create post component.
 */
const CreatePost = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Handle post creation.
   * @param {{ title: string, content: string }} payload Post payload.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (payload) => {
    setLoading(true);
    setError("");

    try {
      const response = await createPost(payload);
      navigate(`/posts/${response.post.id}`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-serif text-3xl text-primary">Write a new post</h1>
      <PostForm
        onSubmit={handleSubmit}
        loading={loading}
        error={error}
        submitLabel="Publish"
      />
    </section>
  );
};

export default CreatePost;
