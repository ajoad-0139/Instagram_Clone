const express = require('express');
const Router = express.Router();

const { uploadMessages, downloadMessages } = require('../Controlers/Messages');

Router.route('/').get(downloadMessages).post(uploadMessages).patch().delete();

module.exports = Router;
