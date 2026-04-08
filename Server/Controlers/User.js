const user = require('../Models/User');
const BadRequestError = require('../Errors/BadRequestError');
const UnauthenticatedError = require('../Errors/UnauthenticatedError');
const bcrypt = require('bcryptjs');
const cloudinary = require('../Config/Cloudinary');

//Sign up controller
const SignUP = async (req, res) => {
  console.log(req.body);
  const User = await user.create(req.body);
  if (!User) throw new BadRequestError('something went wrong');
  const { image, _id, name } = User;
  const token = await User.createJWT();
  res.status(200).json({ image, id: _id, name, token });
};

//Sign in controller
const SignIn = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    throw new BadRequestError('Please provide email and password');
  const User = await user.findOne({ email });
  if (!User) throw new BadRequestError('Please provide valid email');
  const isValidUser = await bcrypt.compare(password, User.password);
  if (!isValidUser)
    throw new UnauthenticatedError('Please provide valid password');
  const token = await User.createJWT();
  const { image, _id, name } = User;
  res.status(200).json({ image, id: _id, name, token });
};

//Profile Picture Uploader to Cloud
const UploadProfilePicture = async (req, res) => {
  const response = await cloudinary.uploader.upload(req.file.path, {
    folder: 'InstagramClone/ProfilePictures',
  });
  if (!response.secure_url) throw new BadRequestError('something went wrong');
  const User = await user.findOneAndUpdate(
    { _id: req.user.userID },
    { image: response.secure_url }
  );
  console.log(User, 'testing....', req.user);
  res.status(200).json({ url: response.secure_url });
};

const getAllUsers = async (req, res) => {
  const allUsers = await user.find({});
  if (!allUsers) throw new BadRequestError('no users found');
  res.status(200).json({ ...allUsers });
};

const getUserByName = async (req, res) => {
  const { content } = req.query;
  if (!content)
    return res.status(400).json({ msg: 'please provide user name' });
  const allUsers = await user.find({
    name: { $regex: `${content}`, $options: 'i' },
  });
  res.status(200).json({ allUsers });
};
const getUserByID = async (req, res) => {
  const { IDs } = req.query;
  const id = JSON.parse(IDs);
  const User = await user.find({ _id: { $in: id } });
  res.status(200).json({ User });
};
const getSingleUserById = async (req, res) => {
  const { _id } = req.query;
  const ids = JSON.parse(_id);
  const User = await user.find({ _id: { $in: ids } });
  res.status(200).json({ User });
};
const getSingleUserBySingleId = async(req, res)=>{
  const {_id} = req.query;
  const User = await user.findOne({_id})
  if(!User) return res.status(404).json({msg:'user not found'});
  res.status(200).json({User});
}

module.exports = {
  SignUP,
  SignIn,
  UploadProfilePicture,
  getAllUsers,
  getUserByName,
  getUserByID,
  getSingleUserById,
  getSingleUserBySingleId
};
