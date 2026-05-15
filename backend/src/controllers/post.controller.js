import prisma from "../prisma/client.js";

/**
 * Parse pagination parameters from a request.
 * @param {import("express").Request} req Express request.
 * @returns {{ page: number, limit: number, skip: number }} Pagination info.
 */
const parsePagination = (req) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const safePage = Number.isNaN(page) || page < 1 ? 1 : page;
  const safeLimit = Number.isNaN(limit) || limit < 1 ? 10 : Math.min(limit, 50);
  const skip = (safePage - 1) * safeLimit;

  return { page: safePage, limit: safeLimit, skip };
};

/**
 * Validate a post payload.
 * @param {string} title Post title.
 * @param {string} content Post content.
 * @returns {boolean} True when payload is valid.
 */
const isValidPost = (title, content) =>
  typeof title === "string" &&
  title.trim().length >= 3 &&
  typeof content === "string" &&
  content.trim().length >= 10;

/**
 * Get a paginated list of posts.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const getPosts = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req);
    const [totalItems, posts] = await Promise.all([
      prisma.post.count(),
      prisma.post.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          author: { select: { username: true } },
          _count: { select: { comments: true } }
        }
      })
    ]);

    const data = posts.map((post) => ({
      id: post.id,
      title: post.title,
      snippet: post.content.slice(0, 200),
      authorName: post.author.username,
      commentCount: post._count.comments,
      createdAt: post.createdAt
    }));

    res.json({
      data,
      page,
      totalItems,
      totalPages: Math.ceil(totalItems / limit)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single post with comments.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const getPostById = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);

    if (Number.isNaN(postId)) {
      res.status(400).json({ message: "Invalid post id" });
      return;
    }

    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: { select: { id: true, username: true } },
        comments: {
          orderBy: { createdAt: "desc" },
          include: { author: { select: { id: true, username: true } } }
        }
      }
    });

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    res.json({
      id: post.id,
      title: post.title,
      content: post.content,
      author: post.author,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      comments: post.comments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new post.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!isValidPost(title, content)) {
      res.status(400).json({ message: "Invalid post details" });
      return;
    }

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        authorId: req.user.id
      }
    });

    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
};

/**
 * Update a post owned by the current user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const updatePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);
    const { title, content } = req.body;

    if (Number.isNaN(postId)) {
      res.status(400).json({ message: "Invalid post id" });
      return;
    }

    if (!isValidPost(title, content)) {
      res.status(400).json({ message: "Invalid post details" });
      return;
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    if (post.authorId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    const updated = await prisma.post.update({
      where: { id: postId },
      data: { title: title.trim(), content: content.trim() }
    });

    res.json({ post: updated });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a post owned by the current user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {Promise<void>}
 */
const deletePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);

    if (Number.isNaN(postId)) {
      res.status(400).json({ message: "Invalid post id" });
      return;
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    if (post.authorId !== req.user.id) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    await prisma.post.delete({ where: { id: postId } });

    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export { createPost, deletePost, getPostById, getPosts, updatePost };
