import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getMessagesByChat = createAsyncThunk(
  'messages/getMessagesByChat',
  async ({ currentToken, id }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/messages',
        {
          params: { chatRef: id },
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

export const uploadMessagesByChat = createAsyncThunk(
  'messages/uploadMessagesByChat',
  async ({ currentToken, data, id }) => {
    // console.log(data);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/messages',
        { data },
        {
          params: { chatRef: id },
          headers: { Authorization: `Bearer ${currentToken}` },
          'Content-Type': 'application/json',
        }
      );
      return response.data;
    } catch (error) {}
  }
);

const initialState = {
  messages: [],
};

const messageSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    appendMessage(state, action) {
      state.messages.push(action.payload);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getMessagesByChat.fulfilled, (state, action) => {
        state.messages = [...action.payload.message];
      })
      .addCase(uploadMessagesByChat.fulfilled, (state, action) => {
        state.messages.push({ ...action.payload.message });
        // console.log(action.payload);
      });
  },
});

export const chatMessages = (state) => state.messages.messages;
export const { appendMessage } = messageSlice.actions;
export default messageSlice.reducer;
