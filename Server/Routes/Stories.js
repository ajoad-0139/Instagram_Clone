const express = require('express');
const Router = express.Router();
const upload = require('../Config/Multer');

const { uploadStory, getStory } = require('../Controlers/Stories');

Router.route('/').get(getStory).post(upload.single('file'), uploadStory);

module.exports = Router;
