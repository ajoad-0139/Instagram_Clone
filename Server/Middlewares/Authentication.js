const UnauthenticatedError = require('../Errors/UnauthenticatedError');
const jwt = require('jsonwebtoken');
const User = require('../Models/User');

const AuthenticationMiddleware = async (req, res, next) => {
  let token = req.headers.authorization;
  // console.log(req.body);
  if (!token)
    throw new UnauthenticatedError('token is missing! please log in again');
  if (!token.startsWith('Bearer'))
    throw new UnauthenticatedError('invalid token');
  token = token.split(' ')[1];
  const payload = jwt.verify(token, process.env.JWT_URI);
  if (!payload.userID) throw new UnauthenticatedError('invalid token');
  const user = await User.findOne({ _id: payload.userID });
  if (!user) throw new UnauthenticatedError('invalid token');
  req.user = { userID: user._id, name: user.name };
  // console.log(req.user);
  next();
};

module.exports = AuthenticationMiddleware;
