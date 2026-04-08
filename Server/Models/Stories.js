const mongoose = require('mongoose');

const storySchema = mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    createdBy: {
      type: Object,
      required: true,
    },
    // index: { expires: 86400 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('stories', storySchema);
