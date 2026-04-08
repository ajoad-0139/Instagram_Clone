const Posts = require('../Models/Posts');
const Follower = require('../Models/Followers');

const getNotifications = async (req, res) => {
  const startDate = new Date();
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() - 1);

  const posts = await Posts.find({
    createdBy: req.user.userID,
    updatedAt: {
      $gte: endDate,
      $lte: startDate,
    },
  });
  const followers = await Follower.find({
    followerID: req.user.userID,
    updatedAt: {
      $gte: endDate,
      $lte: startDate,
    },
  });
  res.status(200).json({ posts, followers });
};

module.exports = { getNotifications };
