import { configureStore } from '@reduxjs/toolkit';
import userSlice from '../Store/UserSlice';
import utilSlice from '../Store/UtilsSlice';
import postSlice from './PostSlice';
import chatSlice from './ChatsSlice';
import messageSlice from './MessageSlice';
import storySlice from './StorySlice';

const store = configureStore({
  reducer: {
    user: userSlice,
    util: utilSlice,
    post: postSlice,
    chats: chatSlice,
    messages: messageSlice,
    stories: storySlice,
  },
});
export default store;
