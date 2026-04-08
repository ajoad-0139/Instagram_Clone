const Messages = require('../Models/Messages');
const Chats = require('../Models/Chats');

const uploadMessages = async (req, res) => {
  const { data } = req.body;
  const { chatRef } = req.query;
  // console.log(req.body, chatRef);
  if (!data || !chatRef)
    return res.status(400).json({ msg: 'please provide message and chatID' });
  const message = await Messages.create({
    sender: req.user.userID,
    content: data,
    chatRef,
  });
  if (!message) return res.status(400).json({ msg: 'something went wrong' });

  const chat = await Chats.findOneAndUpdate(
    { _id: chatRef },
    { isActive: true }
  );
  if (!chat) return res.status(400).json({ msg: 'something went wrong' });
  res.status(200).json({ message });
};

const downloadMessages = async (req, res) => {
  const { chatRef } = await req.query;
  if (!chatRef) return res.status(400).json({ msg: 'please provide chatID' });
  //   console.log(chatRef, req.user.userID);
  const message = await Messages.find({
    chatRef,
  });
  if (!message) return res.status(200).json({ msg: 'no messages found' });
  //   console.log(message);
  res.status(200).json({ message });
};

module.exports = {
  uploadMessages,
  downloadMessages,
};
