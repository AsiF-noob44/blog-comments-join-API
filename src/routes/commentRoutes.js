import express from "express";
import {
  addComment,
  editComment,
  deleteComment,
  getBlogWithComments,
} from "../controllers/commentController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/:blogId", authMiddleware, addComment);
router.put("/:commentId", authMiddleware, editComment);
router.delete("/:commentId", authMiddleware, deleteComment);
router.get("/:blogId", getBlogWithComments);

export default router;
