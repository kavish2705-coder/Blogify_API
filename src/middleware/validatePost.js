const validatePost = (req, res, next) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      error: {
        message: "Title is required"
      }
    });
  }

  next();
};

module.exports = validatePost;
