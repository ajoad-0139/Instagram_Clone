const express = require('express');
const Router = express.Router();

const { getNotifications } = require('../Controlers/Notifications');

Router.route('/').get(getNotifications);

module.exports = Router;
