import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { fetchPostById, updatePost } from "../api/posts.js";
import ErrorMessage from "../components/ErrorMessage.jsx";
import PostForm from "../components/PostForm.jsx";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Render the edit post page.
 * @returns {JSX.Element} Edit post component.
 */
const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [initialValues, setInitialValues] = useState(null);
  const [ownerId, setOwnerId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    /**
     * Load the post for editing.
     * @returns {Promise<void>}
     */
    const loadPost = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetchPostById(id);
        setInitialValues({ title: response.title, content: response.content });
        setOwnerId(response.author?.id ?? null);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  /**
   * Handle post update.
   * @param {{ title: string, content: string }} payload Post payload.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (payload) => {
    setLoading(true);
    setError("");

    try {
      await updatePost(id, payload);
      navigate(`/posts/${id}`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !initialValues) {
    return <p className="text-sm text-muted">Loading...</p>;
  }

  if (!initialValues) {
    return <ErrorMessage message={error || "Post not found"} />;
  }

  const isOwner = ownerId !== null && user?.id === ownerId;

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-serif text-3xl text-primary">Edit post</h1>
      {isOwner ? (
        <PostForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
          submitLabel="Save changes"
        />
      ) : (
        <ErrorMessage message="You are not authorized to edit this post." />
      )}
    </section>
  );
};

export default EditPost;
