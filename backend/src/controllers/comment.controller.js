import prisma from "../prisma/client.js";

/**
 * Validate a comment payload.
 * @param {string} content Comment content.
 * @returns {boolean} True when comment is valid.
 */
const isValidComment = (content) =>
  typeof content === "string" && content.trim().length >= 2;

/**
 * Get comments for a post.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const getComments = async (req, res, next) => {
  try {
    const postId = Number(req.params.postId);

    if (Number.isNaN(postId)) {
      res.status(400).json({ message: "Invalid post id" });
      return;
    }

    const comments = await prisma.comment.findMany({
      where: { postId },
      orderBy: { createdAt: "desc" },
      include: { author: { select: { id: true, username: true } } }
    });

    res.json({ comments });
  } catch (error) {
    next(error);
  }
};

/**
 * Add a comment to a post.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const addComment = async (req, res, next) => {
  try {
    const postId = Number(req.params.postId);
    const { content } = req.body;

    if (Number.isNaN(postId) || !isValidComment(content)) {
      res.status(400).json({ message: "Invalid comment details" });
      return;
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        postId,
        authorId: req.user.id
      },
      include: { author: { select: { id: true, username: true } } }
    });

    res.status(201).json({ comment });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a comment owned by the current user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const deleteComment = async (req, res, next) => {
  try {
    const commentId = Number(req.params.commentId);

    if (Number.isNaN(commentId)) {
      res.status(400).json({ message: "Invalid comment id" });
      return;
    }

    const comment = await prisma.comment.findUnique({ where: { id: commentId } });

    if (!comment) {
      res.status(404).json({ message: "Comment not found" });
      return;
    }

    if (comment.authorId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    await prisma.comment.delete({ where: { id: commentId } });

    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export { addComment, deleteComment, getComments };
