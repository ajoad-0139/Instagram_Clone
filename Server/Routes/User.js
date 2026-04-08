const express = require('express');
const Router = express.Router();
const {
  SignIn,
  SignUP,
  UploadProfilePicture,
  getAllUsers,
  getUserByName,
  getUserByID,
  getSingleUserById,
  getSingleUserBySingleId,
} = require('../Controlers/User');
const upload = require('../Config/Multer');
const AuthenticationMiddleware = require('../Middlewares/Authentication');

//Register Controller
Router.route('/register').post(SignUP);
//Login Controller
Router.route('/login').post(SignIn);
//Profile Picture Route
Router.route('/UploadProfilePicture').post(
  AuthenticationMiddleware,
  upload.single('file'),
  UploadProfilePicture
);
//get all users
Router.route('/').get(AuthenticationMiddleware, getAllUsers);
Router.route('/getByName').get(AuthenticationMiddleware, getUserByName);
Router.route('/getByIds').get(AuthenticationMiddleware, getUserByID);
Router.route('/getSingleUserById').get(
  AuthenticationMiddleware,
  getSingleUserById
);
Router.route('/getSingleUserBySingleId').get(
  AuthenticationMiddleware,
  getSingleUserBySingleId
);

module.exports = Router;
