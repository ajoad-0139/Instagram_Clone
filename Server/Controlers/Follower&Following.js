const BadRequestError = require('../Errors/BadRequestError');
const Followers = require('../Models/Followers');
const Followings = require('../Models/Following');
const Posts = require('../Models/Posts');

const uploadFollower = async (req, res) => {
  const followers = await Followers.create({
    followerID: req.body.id,
    followingID: req.user.userID,
  });
  if (!followers)
    throw new BadRequestError('something went wrong, please try again !');
  console.log(followers);
  res.status(200).json({ followers });
};
const downloadAllFollower = async (req, res) => {
  console.log(req.query);
  const { id } = req.query;
  let followers;
  if (!id) followers = await Followers.find({ followerID: req.user.userID });
  else followers = await Followers.find({ followerID: id });
  if (!followers)
    throw new BadRequestError('something went wrong, please try again !');
  console.log(followers);
  let msg = '';
  if (id) msg = 'others';
  res.status(200).json({ followers, msg });
};
const downloadAllFollowing = async (req, res) => {
  const { id } = req.query;
  let followings;
  if (!id) followings = await Followers.find({ followingID: req.user.userID });
  else followings = await Followers.find({ followingID: id });
  if (!followings)
    throw new BadRequestError('something went wrong, please try again !');
  let msg = '';
  if (id) msg = 'others';
  res.status(200).json({ followings, msg });
};

const deleteFollowing = async (req, res) => {
  const { id } = req.query;
  const post = await Posts.findOne({ _id: id });
  if (!post) return res.status(404).json({ msg: 'post not found' });
  const deletedPerson = await Followers.findOneAndDelete({
    followerID: post.createdBy,
  });
  // console.log(followings);
  res.status(200).json({ deletedPerson });
};

module.exports = {
  uploadFollower,
  downloadAllFollower,
  downloadAllFollowing,
  deleteFollowing,
};
