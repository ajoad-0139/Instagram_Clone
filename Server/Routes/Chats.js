const express = require('express');
const Router = express.Router();

const {
  getSingleChat,
  getAllChats,
  getAllActiveChats,
} = require('../Controlers/Chats');

Router.route('/').get(getAllChats);
Router.route('/individual').get(getSingleChat).post().patch().delete();
Router.route('/getActiveChatsByUserID').get(getAllActiveChats);

module.exports = Router;
