import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const uploadFollower = createAsyncThunk(
  'util/uploadFollower',
  async ({ currentToken, id }) => {
    console.log(id);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/follower',
        { id },
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );
      console.log(response.data.followers);
      return response.data.followers;
    } catch (error) {}
  }
);
export const downloadAllFollower = createAsyncThunk(
  'util/downloadAllFollower',
  async ({ currentToken, id }) => {
    // console.log('all  followers');
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/follower',
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
          params: { id },
        }
      );
      // console.log(response.data, 'all followers');
      return response.data;
    } catch (error) {}
  }
);
export const downloadAllFollowing = createAsyncThunk(
  'util/downloadAllFollowing',
  async ({ currentToken, id }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/following',
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
          params: { id },
        }
      );
      // console.log(response.data, 'all followings');
      return response.data;
    } catch (error) {}
  }
);

export const unfollowPerson = createAsyncThunk(
  'util/unfollowPerson',
  async ({ currentToken, id }) => {
    try {
      const response = await axios.delete(
        'http://localhost:3000/api/v1/following',
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
          params: { id },
        }
      );
      return response.data;
    } catch (error) {}
  }
);

export const downloadNotifications = createAsyncThunk(
  'util/downloadNotifications',
  async ({ currentToken }) => {
    try {
      const response = await axios.get(
        'http://localhost:3000/api/v1/notifications/',
        {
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
  isShowProfilePictureModal: false,
  isShowCreatePostModal: false,
  isShowFindPersonModal: false,
  isShowAboutPostModal: false,
  isShowPublicPostModal: false,
  followers: [],
  followings: [],
  followersForOthers: [],
  followingsForOthers: [],
  notifications: [],
  navWidth: '355px',
  windowSize: null,
  isSearchNav: false,
  isNotificationNav: false,
  isLogout: false,
  isCurrentFollowingAndFollowerNotActiveUser: true,
};

const utilSlice = createSlice({
  name: 'util',
  initialState,
  reducers: {
    setIsShowProfilePictureModal: {
      reducer: (state, action) => {
        state.isShowProfilePictureModal = action.payload;
      },
      prepare: (flag) => {
        return { payload: flag };
      },
    },
    setIsLogout(state, action) {
      state.isLogout = action.payload;
    },
    setIsShowCreatePostModal(state, action) {
      state.isShowCreatePostModal = action.payload;
    },
    setIsShowFindPersonModal(state, action) {
      state.isShowFindPersonModal = action.payload;
    },
    setIsShowAboutPostModal(state, action) {
      state.isShowAboutPostModal = action.payload;
    },
    setIsShowPublicAboutPostModal(state, action) {
      state.isShowPublicPostModal = action.payload;
    },
    setWindowSize(state, action) {
      state.windowSize = action.payload;
    },
    setNavWidth(state, action) {
      state.navWidth = action.payload;
    },
    setIsSearchNav(state, action) {
      state.isSearchNav = action.payload;
    },
    setIsNotificationNav(state, action) {
      state.isNotificationNav = action.payload;
    },
    setIsCurrentFollowingAndFollowerNotActiveUser(state, action) {
      state.isCurrentFollowingAndFollowerNotActiveUser = action.payload;
      console.log(
        state.isCurrentFollowingAndFollowerNotActiveUser,
        'following follower'
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadFollower.fulfilled, (state, action) => {
        state.followings.push(action.payload.followerID);
      })
      .addCase(downloadAllFollowing.fulfilled, (state, action) => {
        if (action.payload.msg) {
          state.followingsForOthers = [];
          Object.entries(action.payload.followings).map((item) =>
            state.followingsForOthers.push(item[1].followerID)
          );
          return;
        }
        state.followings = [];
        Object.entries(action.payload.followings).map((item) =>
          state.followings.push(item[1].followerID)
        );
        console.log(state.followings, 'followings in state');
      })
      .addCase(downloadAllFollower.fulfilled, (state, action) => {
        if (action.payload.msg) {
          state.followersForOthers = [];
          Object.entries(action.payload.followers).map((item) =>
            state.followersForOthers.push(item[1].followingID)
          );
          return;
        }
        state.followers = [];
        Object.entries(action.payload.followers).map((item) =>
          state.followers.push(item[1].followingID)
        );
        // console.log(state.followers, 'check followers state');
      })
      .addCase(downloadNotifications.fulfilled, (state, action) => {
        const { posts, followers } = action.payload;
        const notificationsContent = [...posts, ...followers];
        state.notifications = notificationsContent.sort(
          (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        );
      })
      .addCase(unfollowPerson.fulfilled, (state, action) => {
        console.log(action.payload, 'deleted person', state.followings);
        state.followings = state.followings.filter(
          (item) => item !== action.payload.deletedPerson.followerID
        );
      });
  },
});

export const isShowCreatePostModal = (state) =>
  state.util.isShowCreatePostModal;
export const isShowProfilePictureModal = (state) =>
  state.util.isShowProfilePictureModal;
export const isShowFindPersonModal = (state) =>
  state.util.isShowFindPersonModal;
export const isCurrentFollowingAndFollowerNotActiveUser = (state) =>
  state.util.isCurrentFollowingAndFollowerNotActiveUser;
export const isShowAboutPostModal = (state) => state.util.isShowAboutPostModal;
export const isShowPublicPostModal = (state) =>
  state.util.isShowPublicPostModal;
export const followers = (state) => state.util.followers;
export const followings = (state) => state.util.followings;
export const followingsForOthers = (state) => state.util.followingsForOthers;
export const followersForOthers = (state) => state.util.followersForOthers;
export const windowSize = (state) => state.util.windowSize;
export const navWidth = (state) => state.util.navWidth;
export const isSearchNav = (state) => state.util.isSearchNav;
export const isNotificationNav = (state) => state.util.isNotificationNav;
export const isLogout = (state) => state.util.isLogout;
export const notifications = (state) => state.util.notifications;
export const {
  setIsShowProfilePictureModal,
  setIsShowCreatePostModal,
  setIsShowFindPersonModal,
  setIsShowAboutPostModal,
  setIsShowPublicAboutPostModal,
  setWindowSize,
  setNavWidth,
  setIsSearchNav,
  setIsNotificationNav,
  setIsLogout,
  setIsCurrentFollowingAndFollowerNotActiveUser,
} = utilSlice.actions;
export default utilSlice.reducer;
