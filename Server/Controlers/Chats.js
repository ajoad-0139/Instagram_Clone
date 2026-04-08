const Chats = require('../Models/Chats');

const getSingleChat = async (req, res) => {
  let users = JSON.parse(req.query.users);
  // console.log(users);
  //   return res.json({ msg: 'ok' });

  if (!Array.isArray(users) || users.length === 0) {
    return res
      .status(400)
      .json({ message: 'Please provide a valid array of users.' });
  }
  users.push(`${req.user.userID}`);
  let chat = await Chats.find({
    members: { $all: users },
  });
  //   console.log(chat.length, users.length, chat[0].members);
  let newChat;
  await chat.forEach((item) => {
    if (item.members.length === users.length) {
      for (let i = 0; i < users.length; i++) {
        let f = 1;
        for (let j = 0; j < item.members.length; j++) {
          if (users[i] === item.members[j]) {
            f = 0;
            break;
          }
        }
        if (f) {
          newChat = 'empty';
          break;
        } else f = 1;
      }
      if (newChat === 'empty') newChat = null;
      else newChat = item;
    }
  });
  // console.log(newChat);
  if (newChat) return res.status(200).json({ chat: newChat });

  chat = await Chats.create({ creator: req.user.userID, members: users });
  res.status(200).json({ chat });
};

const getAllChats = async (req, res) => {
  const chats = await Chats.find({ members: { $all: req.user.userID } });
  res.status(200).json({ chats });
};

const getAllActiveChats = async (req, res) => {
  const chats = await Chats.find({
    members: { $all: req.user.userID },
    isActive: true,
  });
  res.status(200).json({ chats });
};

module.exports = {
  getSingleChat,
  getAllChats,
  getAllActiveChats,
};
