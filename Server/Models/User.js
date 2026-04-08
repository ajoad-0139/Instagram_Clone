const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'must provide username'],
      maxlength: 25,
      minlength: 3,
    },
    email: {
      type: String,
      required: [true, 'must provide email'],
      unique: [true, 'email must be unique'],
      match: [
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        'Please provide a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'must provide password'],
      minlength: 6,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true }
);
userSchema.pre(
  'save',
  async function (next) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  },
  { timestamps: true }
);
userSchema.methods.createJWT = function () {
  return jwt.sign({ userID: this._id, name: this.name }, process.env.JWT_URI, {
    expiresIn: '30d',
  });
};
module.exports = mongoose.model('users', userSchema);
