const Posts = require('../Models/Posts');
const User = require('../Models/User');
const Saved = require('../Models/Saved');
const cloudinary = require('../Config/Cloudinary');
const customApiError = require('../Errors/CustomApiError');
const BadRequestError = require('../Errors/BadRequestError');

const createPost = async (req, res) => {
  const response = await cloudinary.uploader.upload(req.file.path, {
    folder: 'InstagramClone/Posts',
  });
  if (!response.secure_url) throw new BadRequestError('something went wrong');
  const post = await Posts.create({
    createdBy: req.user.userID,
    file: response.secure_url,
    bio: req.body.text,
  });
  if (!post) throw new BadRequestError('something went wrong');
  // const { file, bio, _id } = post;
  res.status(200).json({ post });
};

const deletePost = async (req, res) => {
  const { _id } = req.query;

  if (!_id) return res.status(400).json({ msg: 'Post ID is required' });
  const post = await Posts.findOne({ _id });
  if (!post) return res.status(200).json({ msg: 'post not found' });
  // console.log(post.createdBy, req.user.userID);
  if (post.createdBy !== String(req.user.userID))
    return res.status(503).json({ msg: 'unauthorized access' });

  const parts = post.file.split('/');
  const fileName = parts.pop();
  const public_id = fileName.split('.')[0];

  // console.log(parts, fileName, public_id);
  // res.status(200).json({ msg: 'testing' });

  const result = await cloudinary.uploader.destroy(
    `InstagramClone/Posts/${public_id}`
  );
  console.log(result, public_id);
  if (result.result !== 'ok')
    return res.status(200).json({ msg: 'file is not found' });
  const deletePost = await Posts.deleteOne({ _id });
  console.log('deleted');
  res.status(200).json({ _id });
};

const getAllOfPosts = async (req, res) => {
  const posts = await Posts.find({});
  res.status(200).json({ posts });
};

const getAllPosts = async (req, res) => {
  // console.log(req.query, ' req query');
  // res.send('ok');
  const { id } = req.query;
  if (!id) throw new BadRequestError('please provide an userID');
  const posts = await Posts.find({ createdBy: id });
  if (!posts) throw new BadRequestError('no post found');
  // console.log(posts);
  res.status(200).json({ ...posts });
};

const getTimelinePosts = async (req, res) => {
  const followings = JSON.parse(req.query.followings) || [];
  const posts = await Posts.find({ createdBy: { $in: followings } });
  // console.log(posts);
  if (!posts) throw new BadRequestError('something went wrong');
  res.status(200).json({ posts });
};

const setPostLikes = async (req, res) => {
  const { _id } = req.query;
  const post = await Posts.findOne({ _id });
  post.likes.push(String(req.user.userID));
  await post.save();
  console.log(post);
  res.status(200).json({ postID: _id, userID: req.user.userID });
};

const resetPostLikes = async (req, res) => {
  const { _id } = req.query;
  const post = await Posts.findOne({ _id });
  const tempLikes = post.likes.filter(
    (item) => item !== String(req.user.userID)
  );
  post.likes = tempLikes;
  await post.save();
  res.status(200).json({ postID: _id, userID: req.user.userID });
};

const createPostComment = async (req, res) => {
  const { content } = req.body;
  const { _id } = req.query;
  const { userID } = req.user;

  const user = await User.findOne({ _id: userID });
  if (!user) return res.status(404).json({ msg: 'user not found' });
  const userProfile = { name: user.name, image: user.image };
  const post = await Posts.findOne({ _id });
  post.comments.push({ content, userProfile });
  await post.save();
  res.status(200).json({ comment: { userProfile, content }, postID: _id });
};

const getPostByID = async (req, res) => {
  const { _id } = req.query;
  const post = await Posts.findOne({ _id });
  if (!post) return res.status(404).json({ msg: 'post not found' });
  res.status(200).json({ post });
};

const getSaved = async (req, res) => {
  const saved = await Saved.find({ user: req.user.userID });
  res.status(200).json({ saved });
};
const createSaved = async (req, res) => {
  const { _id } = req.query;
  const saved = await Saved.find({ user: req.user.userID });
  const post = await Posts.findOne({ _id });
  saved.posts.push({ ...post });
  await saved.save();
  res.status(200).json(post);
};
const deleteSaved = async (req, res) => {};

module.exports = {
  createPost,
  getAllOfPosts,
  getAllPosts,
  getTimelinePosts,
  setPostLikes,
  resetPostLikes,
  deletePost,
  createPostComment,
  getPostByID,
  getSaved,
  deleteSaved,
  createSaved,
};
