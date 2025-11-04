import Comment from "../models/Comment.js";
import Blog from "../models/Blog.js";

//? Add a comment to a blog post
export const addComment = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { commentText } = req.body;

    // Input validation
    if (!blogId) {
      return res.status(400).json({ message: "Blog ID is required" });
    }

    if (!commentText) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const userId = req.user; // Extracted from authMiddleware (userId)

    const newComment = new Comment({
      commentText,
      blog: blogId,
      user: userId,
    });
    await newComment.save();

    res.status(201).json({
      message: "Comment added successfully",
      comment: {
        id: newComment._id,
        commentText: newComment.commentText,
        blog: newComment.blog,
        user: newComment.user,
        createdAt: newComment.createdAt,
        updatedAt: newComment.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//? Edit a comment
export const editComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { commentText } = req.body;

    // Input validation
    if (!commentId) {
      return res.status(400).json({ message: "Comment ID is required" });
    }

    if (!commentText) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const userId = req.user; // Extracted from authMiddleware (userId)

    // Find the comment by ID and update it
    const updatedComment = await Comment.findOneAndUpdate(
      { _id: commentId, user: userId },
      { commentText },
      { new: true }
    );

    if (!updatedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({
      message: "Comment updated successfully",
      comment: {
        id: updatedComment._id,
        commentText: updatedComment.commentText,
        blog: updatedComment.blog,
        user: updatedComment.user,
        createdAt: updatedComment.createdAt,
        updatedAt: updatedComment.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//? Delete a comment
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    // Input validation
    if (!commentId) {
      return res.status(400).json({ message: "Comment ID is required" });
    }

    const userId = req.user; // Extracted from authMiddleware (userId)

    // Find the comment by ID and delete it
    const deletedComment = await Comment.findOneAndDelete({
      _id: commentId,
      user: userId,
    });

    if (!deletedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.status(200).json({
      message: "Comment deleted successfully",
      comment: {
        id: deletedComment._id,
        commentText: deletedComment.commentText,
        blog: deletedComment.blog,
        user: deletedComment.user,
        createdAt: deletedComment.createdAt,
        updatedAt: deletedComment.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get comments for a specific blog post
export const getBlogWithComments = async (req, res) => {
  try {
    const { blogId } = req.params;

    // Input validation
    if (!blogId) {
      return res.status(400).json({ message: "Blog ID is required" });
    }

    // Find the blog
    const blog = await Blog.findById(blogId).populate(
      "author",
      "username email"
    );
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Find all comments for this blog
    const comments = await Comment.find({ blog: blogId })
      .populate("user", "username email")
      .sort({ createdAt: -1 }); // Newest first

    res.status(200).json({
      message: "Blog and comments retrieved successfully",
      blog: {
        id: blog._id,
        title: blog.title,
        content: blog.content,
        author: blog.author,
        createdAt: blog.createdAt,
        updatedAt: blog.updatedAt,
      },
      comments: comments.map((comment) => ({
        id: comment._id,
        commentText: comment.commentText,
        user: comment.user,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      })),
      totalComments: comments.length,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
