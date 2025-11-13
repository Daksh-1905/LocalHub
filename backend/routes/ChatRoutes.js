const express = require("express");
const { tokenVerification } = require("../middlewares/AuthMiddleware");
const {
  getAllChats,
  createOrUpdateChat,
  mapConnection,
} = require("../controllers/ChatController");

const router = express.Router();

router.get("/chats", tokenVerification, getAllChats);
router.post("/chats", tokenVerification, createOrUpdateChat);
router.post("/mapConnection", tokenVerification, mapConnection);

module.exports = router;
