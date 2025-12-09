const { get } = require("mongoose");
const Chat = require("../models/ChatModel");

const getAllChats = async (req, res) => {
  try {
    let chats;
    if (req.user.role === "vendor") {
      chats = await Chat.find({
        to: {
          _id: req.user._id,
          firstName: req.user.firstName,
          lastName: req.user.lastName,
        },
      });
    } else {
      chats = await Chat.find({
        from: {
          _id: req.user._id,
          firstName: req.user.firstName,
          lastName: req.user.lastName,
        },
      });
    }
    return res.status(200).json({
      message: "Chats retrieved Successfully",
      chats: chats,
      _id: req.user._id,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getSingleChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      from: {
        _id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
      },
      to: {
        _id: req.query.recipientId,
        firstName: req.query.recipientFirstName,
        lastName: req.query.recipientLastName,
      },
    });

    return res.status(200).json({
      message: "Chats retrieved Successfully",
      chat: chat,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const createOrUpdateChat = async (req, res) => {
  try {
    const {
      messageToSend,
      recipientId,
      recipientFirstName,
      recipientLastName,
    } = req.body;
    let from, to;
    if (req.user.role === "vendor") {
      from = {
        _id: recipientId,
        firstName: recipientFirstName,
        lastName: recipientLastName,
      };
      to = {
        _id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
      };
    } else {
      from = {
        _id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
      };
      to = {
        _id: recipientId,
        firstName: recipientFirstName,
        lastName: recipientLastName,
      };
    }
    await Chat.findOneAndUpdate(
      { from: from, to: to },
      { $push: { messages: messageToSend } },
      { upsert: true, new: true }
    );
    return res.status(200).json({ message: "Message sent" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const mapConnection = async (req, res) => {
  try {
    const { socket } = req.body;
    socket.emit("user:join", req.user._id);
    return res.status(200).json({ message: "Connection mapped" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getAllChats,
  createOrUpdateChat,
  mapConnection,
  getSingleChat,
};
