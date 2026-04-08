const express = require('express');
const Router = express.Router();
const {
  createPost,
  getAllPosts,
  getAllOfPosts,
  getTimelinePosts,
  setPostLikes,
  resetPostLikes,
  deletePost,
  createPostComment,
  getPostByID,
  getSaved,
  createSaved,
  deleteSaved,
} = require('../Controlers/Posts');
const upload = require('../Config/Multer');

Router.route('/')
  .post(upload.single('file'), createPost)
  .get(getAllPosts)
  .delete(deletePost);
Router.route('/timelinePosts').get(getTimelinePosts);
Router.route('/likes').patch(setPostLikes).delete(resetPostLikes);
Router.route('/comments').post(createPostComment).delete();
Router.route('/all').get(getAllOfPosts);
Router.route('/getById').get(getPostByID);
Router.route('/saved').get(getSaved).post(createSaved).delete(deleteSaved);

module.exports = Router;
