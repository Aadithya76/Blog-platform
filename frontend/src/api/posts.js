import { apiClient } from "./client.js";

/**
 * Fetch paginated posts.
 * @param {number} page Page number.
 * @param {number} limit Items per page.
 * @returns {Promise<{ data: Array, page: number, totalItems: number, totalPages: number }>} Posts response.
 */
const fetchPosts = async (page = 1, limit = 10) => {
  const response = await apiClient.get("/posts", {
    params: { page, limit }
  });
  return response.data;
};

/**
 * Fetch a single post by id.
 * @param {number|string} id Post id.
 * @returns {Promise<Object>} Post response.
 */
const fetchPostById = async (id) => {
  const response = await apiClient.get(`/posts/${id}`);
  return response.data;
};

/**
 * Create a new post.
 * @param {{ title: string, content: string }} payload Post payload.
 * @returns {Promise<{ post: Object }>} Created post.
 */
const createPost = async (payload) => {
  const response = await apiClient.post("/posts", payload);
  return response.data;
};

/**
 * Update an existing post.
 * @param {number|string} id Post id.
 * @param {{ title: string, content: string }} payload Post payload.
 * @returns {Promise<{ post: Object }>} Updated post.
 */
const updatePost = async (id, payload) => {
  const response = await apiClient.put(`/posts/${id}`, payload);
  return response.data;
};

/**
 * Delete a post.
 * @param {number|string} id Post id.
 * @returns {Promise<{ success: boolean }>} Delete response.
 */
const deletePost = async (id) => {
  const response = await apiClient.delete(`/posts/${id}`);
  return response.data;
};

export { createPost, deletePost, fetchPostById, fetchPosts, updatePost };
