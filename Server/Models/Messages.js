const mongoose = require('mongoose');
const messageSchema = mongoose.Schema(
  {
    sender: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: String,
    },
    chatRef: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = new mongoose.model('messages', messageSchema);
