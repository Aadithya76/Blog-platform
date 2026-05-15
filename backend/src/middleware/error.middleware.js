/**
 * Handle errors in a consistent JSON response.
 * @param {Error} error Error instance.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Next function.
 * @returns {void}
 */
const errorMiddleware = (error, req, res, next) => {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  const status = error.statusCode || 500;
  const message = error.message || "Something went wrong";

  res.status(status).json({ success: false, message });
};

export { errorMiddleware };
