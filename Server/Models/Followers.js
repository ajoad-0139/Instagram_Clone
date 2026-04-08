const mongoose = require('mongoose');

const followerSchema = mongoose.Schema(
  {
    followerID: {
      type: String,
    },
    followingID: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = new mongoose.model('followers', followerSchema);
