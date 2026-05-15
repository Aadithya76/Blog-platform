import { apiClient } from "./client.js";

/**
 * Fetch comments for a post.
 * @param {number|string} postId Post id.
 * @returns {Promise<{ comments: Array }>} Comments response.
 */
const fetchComments = async (postId) => {
  const response = await apiClient.get(`/posts/${postId}/comments`);
  return response.data;
};

/**
 * Add a comment to a post.
 * @param {number|string} postId Post id.
 * @param {{ content: string }} payload Comment payload.
 * @returns {Promise<{ comment: Object }>} Created comment.
 */
const addComment = async (postId, payload) => {
  const response = await apiClient.post(
    `/posts/${postId}/comments`,
    payload
  );
  return response.data;
};

/**
 * Delete a comment.
 * @param {number|string} postId Post id.
 * @param {number|string} commentId Comment id.
 * @returns {Promise<{ success: boolean }>} Delete response.
 */
const deleteComment = async (postId, commentId) => {
  const response = await apiClient.delete(
    `/posts/${postId}/comments/${commentId}`
  );
  return response.data;
};

export { addComment, deleteComment, fetchComments };
