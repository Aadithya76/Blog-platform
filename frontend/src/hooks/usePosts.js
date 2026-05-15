import { useEffect, useState } from "react";

import { fetchPosts } from "../api/posts.js";

/**
 * Fetch and manage posts with pagination.
 * @param {number} initialPage Initial page number.
 * @param {number} limit Page size.
 * @returns {{ posts: Array, loading: boolean, error: string, page: number, totalPages: number, setPage: Function, refresh: Function }} Hook state.
 */
const usePosts = (initialPage = 1, limit = 10) => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Load posts from the API.
   * @returns {Promise<void>}
   */
  const loadPosts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchPosts(page, limit);
      setPosts(response.data || []);
      setTotalPages(response.totalPages || 1);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [page, limit]);

  return {
    posts,
    loading,
    error,
    page,
    totalPages,
    setPage,
    refresh: loadPosts
  };
};

export { usePosts };
