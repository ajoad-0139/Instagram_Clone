require('dotenv').config();
require('express-async-errors');
const errorHandlerMiddleware = require('./Middlewares/ErrorHandler');
const AuthenticationMiddleware = require('./Middlewares/Authentication');
const connectDB = require('./Utils/connectDB');
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const User = require('./Routes/User');
const Posts = require('./Routes/Posts');
const FollowingAndFollower = require('./Routes/Follower&Following');
const Chats = require('./Routes/Chats');
const Messages = require('./Routes/Messages');
const Stories = require('./Routes/Stories');
const Notifications = require('./Routes/Notifications');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('random');
});

app.use('/api/v1/user', User);
app.use('/api/v1/posts', AuthenticationMiddleware, Posts);
app.use('/api/v1', AuthenticationMiddleware, FollowingAndFollower);
app.use('/api/v1/chats', AuthenticationMiddleware, Chats);
app.use('/api/v1/messages', AuthenticationMiddleware, Messages);
app.use('/api/v1/stories', AuthenticationMiddleware, Stories);
app.use('/api/v1/notifications', AuthenticationMiddleware, Notifications);

app.use(errorHandlerMiddleware);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    const server = app.listen(3000, () => {
      console.log('server is listening on port 3000');
    });

    const io = require('socket.io')(server, {
      pingTimeout: 60000,
      cors: {},
    });

    io.on('connection', (socket) => {
      // console.log('connected to socket.to');

      socket.on('user', (user) => {
        socket.join(user.id);
        console.log(`user ${user.name} joined`);
      });
      socket.on('join room', (room) => {
        socket.join(room);
        console.log('user joined room ' + room);
      });
      socket.on('new message', (content) => {
        console.log(content);
        const timestamp = Date.now().toString(36);
        const randomString = Math.random().toString(36).substring(2, 8);
        socket.in(content.chatID).emit('message received', {
          ...content,
          _id: `${timestamp}-${randomString}`,
        });
      });
    });
  } catch (error) {
    console.log(error);
  }
};

start();
