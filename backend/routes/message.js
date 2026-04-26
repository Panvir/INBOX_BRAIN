import express from "express";
import {
  addMessage,
  deleteMessage,
  getMessages,
  toggleTask
} from "../controllers/messageController.js";

const router = express.Router();

router.post("/message", addMessage);
router.get("/messages", getMessages);
router.patch("/messages/:id/tasks/:taskIndex", toggleTask);
router.delete("/messages/:id", deleteMessage);

export default router;
