const mongoose = require('mongoose');
const chatSchema = mongoose.Schema(
  {
    creator: {
      type: String,
      required: true,
    },
    members: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('chats', chatSchema);
