import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { act } from 'react';
import { followings } from './UtilsSlice';

export const uploadPost = createAsyncThunk(
  'post/uploadPost',
  async ({ data, currentToken }) => {
    const response = await axios.post(
      'http://localhost:3000/api/v1/posts/',
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${currentToken}`,
        },
      },
    );
    console.log(response.data);
    return response.data;
  },
);

export const downloadAllPosts = createAsyncThunk(
  'post/downloadAllPosts',
  async ({ currentToken }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/posts/all',
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        },
      );
      return response.data;
    } catch (error) {}
  },
);

export const downloadPostById = createAsyncThunk(
  'post/downloadPostById',
  async ({ currentToken, _id }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/posts/getById',
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { _id },
        },
      );
      return response.data;
    } catch (error) {}
  },
);

export const downloadPost = createAsyncThunk(
  'post/downloadPost',
  async ({ currentToken, id }) => {
    // console.log(currentToken, id, 'testing the token');
    console.log(id, 'inside the downloadPost thunk');
    try {
      const response = await axios.get('http://localhost:3000/api/v1/posts/', {
        headers: {
          // 'Content-Type': 'application/json',
          Authorization: `Bearer ${currentToken}`,
        },
        params: { id },
      });
      // console.log(response.data, 'inside of the thunk');
      return response.data;
    } catch (error) {}
  },
);

export const downloadTimelinePosts = createAsyncThunk(
  'post/downloadTimelinePosts',
  async ({ currentToken, currentFollowings }) => {
    console.log(currentFollowings, 'current followings');
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/posts/timelinePosts',
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { followings: JSON.stringify(currentFollowings) },
        },
      );
      console.log(response.data);
      return response.data.posts;
    } catch (error) {}
  },
);

export const deletePost = createAsyncThunk(
  'post/deletePost',
  async ({ currentToken, _id }) => {
    try {
      const response = await axios.delete(
        'http://localhost:3000/api/v1/posts/',
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { _id },
        },
      );
      return response.data;
    } catch (error) {}
  },
);

export const setPostLike = createAsyncThunk(
  'post/setPostLike',
  async ({ currentToken, _id }) => {
    try {
      const response = await axios.patch(
        'http://localhost:3000/api/v1/posts/likes',
        null,
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { _id },
        },
      );
      return response.data;
    } catch (error) {}
  },
);
export const resetPostLike = createAsyncThunk(
  'post/resetPostLike',
  async ({ currentToken, _id }) => {
    try {
      const response = await axios.delete(
        'http://localhost:3000/api/v1/posts/likes',
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { _id },
        },
      );
      return response.data;
    } catch (error) {}
  },
);

export const createPostComment = createAsyncThunk(
  'post/createPostComment',
  async ({ currentToken, _id, content }) => {
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/posts/comments',
        { content },
        {
          headers: {
            // 'Content-Type': 'application/json',
            Authorization: `Bearer ${currentToken}`,
          },
          params: { _id },
        },
      );
      return response.data;
    } catch (error) {}
  },
);

const initialState = {
  postById: null,
  allPosts: [],
  posts: [],
  timelinePosts: [],
  isPostDeleted: false,
  status: 'pending',
};

const postSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    setPostStatus(state, action) {
      state.status = action.payload;
    },
    setIsPostDeleted(state, action) {
      state.isPostDeleted = action.payload;
    },
    setPostById(state, action) {
      state.postById = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(downloadAllPosts.fulfilled, (state, action) => {
        state.allPosts = action.payload.posts;
      })
      .addCase(uploadPost.fulfilled, (state, action) => {
        console.log(action.payload.post);
        state.posts.push(action.payload.post);
        state.status = 'success';
      })
      .addCase(downloadPost.fulfilled, (state, action) => {
        state.posts = [];
        Object.entries(action.payload).map((item) => state.posts.push(item[1]));
      })
      .addCase(downloadTimelinePosts.fulfilled, (state, action) => {
        state.timelinePosts = [];
        Object.entries(action.payload).map((item) =>
          state.timelinePosts.push(item[1]),
        );
      })
      .addCase(setPostLike.fulfilled, (state, action) => {
        console.log('likes added ', action.payload);
        const { userID, postID } = action.payload;
        state.timelinePosts.map((item) => {
          if (item._id === postID) item.likes.push(userID);
        });
        if (state.postById) {
          state.postById.likes.push(userID);
        }
      })
      .addCase(resetPostLike.fulfilled, (state, action) => {
        console.log('likes removed ', action.payload);
        const { userID, postID } = action.payload;
        state.timelinePosts.map((item) => {
          if (item._id === postID) {
            const tempLikes = item.likes.filter((like) => like !== userID);
            item.likes = tempLikes;
          }
        });
        if (state.postById) {
          const tempItem = state.postById.likes.filter(
            (item) => item !== userID,
          );
          state.postById.likes = tempItem;
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        console.log(action.payload);
        const tempPosts = state.timelinePosts.filter(
          (item) => item._id !== action.payload._id,
        );
        state.timelinePosts = tempPosts;
        state.isPostDeleted = true;
      })
      .addCase(createPostComment.fulfilled, (state, action) => {
        const { comment, postID } = action.payload;
        if (state.postById._id === postID)
          state.postById.comments.push(comment);
        state.timelinePosts.map((item) => {
          if (item._id === postID) item.comments.push(comment);
        });
      })
      .addCase(downloadPostById.fulfilled, (state, action) => {
        state.postById = action.payload.post;
      });
  },
});

export default postSlice.reducer;
export const postStatus = (state) => state.post.status;
export const allPosts = (state) => state.post.allPosts;
export const posts = (state) => state.post.posts;
export const timelinePosts = (state) => state.post.timelinePosts;
export const postById = (state) => state.post.postById;
export const isPostDeleted = (state) => state.post.isPostDeleted;
export const { setPostStatus, setIsPostDeleted, setPostById } =
  postSlice.actions;
