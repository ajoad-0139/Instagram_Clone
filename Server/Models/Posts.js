const mongoose = require('mongoose');

const postSchema = mongoose.Schema(
  {
    bio: {
      type: String,
    },
    file: {
      type: String,
      required: [true, 'must provide images/videos'],
    },
    createdBy: {
      type: String,
    },
    likes: {
      type: [String],
      default: [],
    },
    comments: {
      type: [Object],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = new mongoose.model('posts', postSchema);
