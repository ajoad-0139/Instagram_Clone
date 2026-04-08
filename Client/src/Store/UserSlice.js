import { combineSlices, createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import axios from 'axios';

export const registerUser = createAsyncThunk(
  'user/registerUser',
  async (user) => {
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/user/register',
        user
      );
      return response.data;
    } catch (error) {
      console.log(error.message);
    }
  }
);
export const loginUser = createAsyncThunk('user/loginUser', async (user) => {
  try {
    const response = await axios.post(
      'http://localhost:3000/api/v1/user/login',
      user
    );
    return response.data;
    // console.log(response.data);
  } catch (error) {}
});

export const getAllUsers = createAsyncThunk(
  'user/getAllUsers',
  async ({ currentToken }) => {
    try {
      const response = await axios.get('http://localhost:3000/api/v1/user/', {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });
      console.log(response.data);
      return response.data;
    } catch (error) {}
  }
);

export const uploadProfilePicture = createAsyncThunk(
  'user/uploadProfilePicture',
  async ({ data, currentToken }) => {
    console.log(currentToken, 'identifier');
    // console.log(image);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/user/UploadProfilePicture',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );
      console.log(response.data);
      return response.data;
    } catch (error) {}
  }
);

export const searchUserByName = createAsyncThunk(
  'user/searchUserByName',
  async ({ content, currentToken }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/user/getByName',
        {
          params: { content },
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

export const searchUserByID = createAsyncThunk(
  'user/searchUserByID',
  async ({ currentToken, tempUserIDs }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/user/getByIds',
        {
          params: { IDs: JSON.stringify(tempUserIDs) },
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);
export const searchSingleUserById = createAsyncThunk(
  'user/searchSingleUserById',
  async ({ currentToken, IDS }) => {
    console.log(IDS, 'IDS');
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/user/getSingleUserById',
        {
          params: { _id: JSON.stringify(IDS) },
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);
export const searchSingleUserBySingleId = createAsyncThunk(
  'user/searchSingleUserBySingleId',
  async ({ currentToken, _id }) => {
    // console.log(IDS, 'IDS');
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/user/getSingleUserBySingleId',
        {
          params: { _id },
          headers: { Authorization: `Bearer ${currentToken}` },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

const initialState = {
  users: { id: '', name: '', image_url: '' },
  allUsers: [],
  usersByName: [],
  userById: null,
  userBySingleId: null,
  activeChatUsers: [],
  status: 'pending',
  uploadStatus: false,
  error: null,
  token: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setToken: {
      reducer: (state, action) => {
        state.token = action.payload;
      },
      prepare: (token) => {
        return { payload: token };
      },
    },
    removeToken(state, action) {
      state.token = null;
    },
    clearUploadStatus(state, action) {
      state.uploadStatus = false;
    },
    setUser(state, action) {
      state.users = action.payload;
    },
    setUploadStatus(state, action) {
      state.uploadStatus = action.payload;
    },
    setUsersByName(state, action) {
      state.usersByName = action.payload;
    },
    setUserBySingleId(state, action){
      state.userBySingleId=action.payload;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'success';
        const { name, image, id } = action.payload;
        state.users.name = name;
        state.users.image_url = image;
        localStorage.setItem(
          'instagramUser',
          JSON.stringify(action.payload.token)
        );
        localStorage.removeItem('currentUser');
        localStorage.setItem(
          'currentUser',
          JSON.stringify({ id, name, image_url: image })
        );
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = true;
      })
      .addCase(registerUser.pending, (state, action) => {
        state.status = 'pending';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'success';
        const { name, image, id } = action.payload;
        state.users.name = name;
        state.users.image_url = image;
        localStorage.setItem(
          'instagramUser',
          JSON.stringify(action.payload.token)
        );
        localStorage.removeItem('currentUser');
        localStorage.setItem(
          'currentUser',
          JSON.stringify({ id, name, image_url: image })
        );
        state.token = action.payload.token;
        // console.log(action.payload);
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        Object.entries(action.payload).map((item) => state.allUsers.push(item));
      })
      .addCase(uploadProfilePicture.fulfilled, (state, action) => {
        const { url } = action.payload;
        // console.log(image, 'checking');
        const tempUser = JSON.parse(localStorage.getItem('currentUser'));
        localStorage.removeItem('currentUser');
        localStorage.setItem(
          'currentUser',
          JSON.stringify({ ...tempUser, image_url: url })
        );
        state.users.image_url = url;
        state.uploadStatus = true;
      })
      .addCase(searchUserByName.fulfilled, (state, action) => {
        state.usersByName = [...action.payload.allUsers];
      })
      .addCase(searchUserByID.fulfilled, (state, action) => {
        state.activeChatUsers = [...action.payload.User];
      })
      .addCase(searchSingleUserById.fulfilled, (state, action) => {
        console.log(action.payload.User, 'users by ids');
        state.userById = action.payload.User;
      })
      .addCase(searchSingleUserBySingleId.fulfilled, (state, action) => {
        state.userBySingleId = action.payload.User;
      });
  },
});

export const uploadStatus = (state) => state.user.uploadStatus;
export const user = (state) => state.user.users;
export const allUsers = (state) => state.user.allUsers;
export const token = (state) => state.user.token;
export const status = (state) => state.user.status;
export const currentUser = (state) => state.user.users;
export const usersByName = (state) => state.user.usersByName;
export const activeChatUsers = (state) => state.user.activeChatUsers;
export const userById = (state) => state.user.userById;
export const userBySingleId = (state) => state.user.userBySingleId;
export default userSlice.reducer;
export const {
  setToken,
  clearUploadStatus,
  setUser,
  setUploadStatus,
  setUsersByName,
  setUserBySingleId
} = userSlice.actions;
