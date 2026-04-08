const Story = require('../Models/Stories');
const User = require('../Models/User');
const cloudinary = require('../Config/Cloudinary');
const mongoose = require('mongoose');

const uploadStory = async (req, res) => {
  // console.log('working...');
  const response = await cloudinary.uploader.upload(req.file.path, {
    folder: 'InstagramClone/Stories',
  });
  if (!response.secure_url) throw new BadRequestError('something went wrong');
  const user = await User.find({ _id: req.user.userID });
  const story = await Story.create({
    createdBy: user,
    url: response.secure_url,
  });
  if (!story) res.status(400).json({ msg: 'something went wrong' });
  res.status(200).json({ story });
};
const getStory = async (req, res) => {
  const { users } = req.query;
  if (!users) return res.status(400).json({ msg: 'please provide followings' });

  const followings = JSON.parse(users) || [];
  followings.push(`${req.user.userID}`);
  // console.log(followings);

  const stories = await Story.find({
    createdBy: {
      $elemMatch: {
        _id: { $in: followings.map((id) => new mongoose.Types.ObjectId(id)) },
      },
    },
  });

  // console.log(followings, stories);

  res.status(200).json({ stories });
};

module.exports = { uploadStory, getStory };
