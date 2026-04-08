import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getSingleChat = createAsyncThunk(
  'chats/getSingleChat',
  async ({ currentToken, users }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/chats/individual',
        {
          params: { users: JSON.stringify(users) },
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

export const getAllActiveChats = createAsyncThunk(
  'chats/getAllActiveChats',
  async ({ currentToken }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/chats/getActiveChatsByUserID',
        {
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

const initialState = {
  allChats: [],
  allActiveChats: [],
  activeChat: null,
};

const chatSlice = createSlice({
  name: 'chats',
  initialState,
  reducers: {
    setActiveChat(state, action) {
      state.activeChat = { chat: action.payload };
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getSingleChat.fulfilled, (state, action) => {
        state.activeChat = action.payload;
      })
      .addCase(getAllActiveChats.fulfilled, (state, action) => {
        console.log(action.payload, 'all active chats...');
        state.allActiveChats = [...action.payload.chats];
      });
  },
});

export const allActiveChats = (state) => state.chats.allActiveChats;
export const activeChat = (state) => state.chats.activeChat;
export default chatSlice.reducer;
export const { setActiveChat } = chatSlice.actions;
