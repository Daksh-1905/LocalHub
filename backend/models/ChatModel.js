const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    from: {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
      },
      firstName: {
        type: String,
        required: true,
      },
      lastName: {
        type: String,
      },
    },
    to: {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
      },
      firstName: {
        type: String,
        required: true,
      },
      lastName: {
        type: String,
      },
    },
    messages: [
      {
        text: {
          type: String,
          required: true,
        },
        seenStatus: {
          type: Boolean,
          required: true,
        },
        whoSent: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);
const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;
