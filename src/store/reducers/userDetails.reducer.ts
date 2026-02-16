import { createSlice } from "@reduxjs/toolkit";
import {
  blockUserFromApp,
  getUserDetails,
  unblockUserFromApp,
  updateUserDetails,
  clearUserCache,
} from "@/store/actions/userDetails.action";
import type { UserDetailsResponse } from "@/types/UserDeatils.type";

interface UserDetailsState {
  data: UserDetailsResponse | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  updateStatus: "idle" | "loading" | "succeeded" | "failed";
  updateError: string | null;
  blockStatus: "idle" | "loading" | "succeeded" | "failed";
  blockError: string | null;
  clearCacheStatus: "idle" | "loading" | "succeeded" | "failed"; 
  clearCacheError: string | null; 
}

const initialState: UserDetailsState = {
  data: null,
  status: "idle",
  error: null,
  updateStatus: "idle",
  updateError: null,
  blockStatus: "idle",
  blockError: null,
  clearCacheStatus: "idle", 
  clearCacheError: null,
};

const userDetailsSlice = createSlice({
  name: "userDetails",
  initialState,
  reducers: {
    resetUserDetails: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
      state.clearCacheStatus = "idle"; 
      state.clearCacheError = null; 
    },
  },
  extraReducers: (builder) => {
    builder
     // get User
      .addCase(getUserDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(getUserDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      })
      // UPDATE USER
      .addCase(updateUserDetails.pending, (state) => {
        state.updateStatus = "loading";
        state.updateError = null;
      })
      .addCase(updateUserDetails.fulfilled, (state, action) => {
        state.updateStatus = "succeeded";
        state.data = action.payload;
      })
      .addCase(updateUserDetails.rejected, (state, action) => {
        state.updateStatus = "failed";
        state.updateError = action.payload || "Failed to update user";
      })
      // BLOCK USER
      .addCase(blockUserFromApp.pending, (state) => {
        state.blockStatus = "loading";
        state.blockError = null;
      })
      .addCase(blockUserFromApp.fulfilled, (state, action) => {
        state.blockStatus = "succeeded";
        state.data = action.payload;
      })
      .addCase(blockUserFromApp.rejected, (state, action) => {
        state.blockStatus = "failed";
        state.blockError = action.payload || "Failed to block user";
      })
      // UNBLOCK USER
      .addCase(unblockUserFromApp.pending, (state) => {
        state.blockStatus = "loading";
        state.blockError = null;
      })
      .addCase(unblockUserFromApp.fulfilled, (state, action) => {
        state.blockStatus = "succeeded";
        state.data = action.payload;
      })
      .addCase(unblockUserFromApp.rejected, (state, action) => {
        state.blockStatus = "failed";
        state.blockError = action.payload || "Failed to unblock user";
      })

      // CLEAR USER CACHE
      .addCase(clearUserCache.pending, (state) => {
        state.clearCacheStatus = "loading";
        state.clearCacheError = null;
      })
      .addCase(clearUserCache.fulfilled, (state) => {
        state.clearCacheStatus = "succeeded";
      })
      .addCase(clearUserCache.rejected, (state, action) => {
        state.clearCacheStatus = "failed";
        state.clearCacheError =
          action.payload || "Failed to clear user cache";
      });
  },
});

export const { resetUserDetails } = userDetailsSlice.actions;
export default userDetailsSlice.reducer;
