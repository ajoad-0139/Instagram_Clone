const mongoose = require('mongoose');

const savedSchema = mongoose.Schema({
  user: {
    type: String,
  },
  posts: {
    type: [Object],
  },
});

module.exports = new mongoose.model('saved', savedSchema);
