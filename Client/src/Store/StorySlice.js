import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const uploadStory = createAsyncThunk(
  'stories/uploadStory',
  async ({ currentToken, data }) => {
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/stories/',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );
      console.log('inside upload story thunk');
      return response.data;
    } catch (error) {}
  }
);

export const getStories = createAsyncThunk(
  'stories/getStories',
  async ({ currentToken, currentFollowings }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/stories/',
        {
          params: { users: JSON.stringify(currentFollowings) },
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

const initialState = {
  Stories: [],
};

const storySlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(uploadStory.fulfilled, (state, action) => {
        console.log(action.payload);
        state.Stories.push(action.payload.story);
      })
      .addCase(getStories.fulfilled, (state, action) => {
        console.log(action.payload.stories);
        state.Stories = action.payload.stories;
      });
  },
});

export const stories = (state) => state.stories.Stories;
export default storySlice.reducer;
