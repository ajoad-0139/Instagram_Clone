const express = require('express');
const Router = express.Router();

const {
  uploadFollower,
  downloadAllFollower,
  downloadAllFollowing,
  deleteFollowing,
} = require('../Controlers/Follower&Following');

Router.route('/follower').post(uploadFollower).get(downloadAllFollower);
Router.route('/following').get(downloadAllFollowing).delete(deleteFollowing);

module.exports = Router;
