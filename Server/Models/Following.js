const mongoose = require('mongoose');

const followingSchema = mongoose.Schema(
  {
    followingID: {
      type: String,
    },
  },
  { timeStamps: true }
);

module.exports = new mongoose.model('following', followingSchema);
