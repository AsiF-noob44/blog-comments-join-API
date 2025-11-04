import express from "express";
import {
  createBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createBlog);
router.get("/", getAllBlogs);
router.put("/:blogId", authMiddleware, updateBlog);
router.delete("/:blogId", authMiddleware, deleteBlog);

export default router;
