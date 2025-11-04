import Blog from "../models/Blog.js";

//? Create a new blog post
export const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Input validation
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const author = req.user; // Extracted from authMiddleware (userId)

    const newBlog = new Blog({ title, content, author });
    await newBlog.save();

    res.status(201).json({
      message: "Blog created successfully",
      blog: {
        id: newBlog._id,
        title: newBlog.title,
        content: newBlog.content,
        author: newBlog.author,
        createdAt: newBlog.createdAt,
        updatedAt: newBlog.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//? Update a blog post
export const updateBlog = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { title, content } = req.body;

    // Input validation
    if (!blogId) {
      return res.status(400).json({ message: "Blog ID is required" });
    }

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const author = req.user; // Extracted from authMiddleware (userId)

    // Find the blog by ID and update it
    const updatedBlog = await Blog.findOneAndUpdate(
      { _id: blogId, author },
      { title, content },
      { new: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({
      message: "Blog updated successfully",
      blog: {
        id: updatedBlog._id,
        title: updatedBlog.title,
        content: updatedBlog.content,
        author: updatedBlog.author,
        createdAt: updatedBlog.createdAt,
        updatedAt: updatedBlog.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//? Get all blog posts
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username email") // Populate author details
      .sort({ createdAt: -1 }); // Sort by newest first

    res.status(200).json({
      message: "Blogs retrieved successfully",
      blogs,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

//? Delete a blog post
export const deleteBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    // Input validation
    if (!blogId) {
      return res.status(400).json({ message: "Blog ID is required" });
    }

    const author = req.user; // Extracted from authMiddleware (userId)

    // Find the blog by ID and delete it
    const deletedBlog = await Blog.findOneAndDelete({
      _id: blogId,
      author,
    });

    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({
      message: "Blog deleted successfully",
      blog: {
        id: deletedBlog._id,
        title: deletedBlog.title,
        content: deletedBlog.content,
        author: deletedBlog.author,
        createdAt: deletedBlog.createdAt,
        updatedAt: deletedBlog.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
