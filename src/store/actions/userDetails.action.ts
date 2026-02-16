import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/lib/axios";
import type { AxiosError } from "axios";
import type { UserDetailsResponse, GetUserDetailsPayload, UpdateUserDetailsResponse, UpdateUserDetailsPayload } from "@/types/UserDeatils.type";

export const getUserDetails = createAsyncThunk<
  UserDetailsResponse,
  GetUserDetailsPayload,
  { rejectValue: string }
>(
  "admin/getUserDetails",
  async ({ mobileNumber }, { rejectWithValue }) => {
    try {
      const res = await api.get(
        `/v1/admin/userDetails?mobileNumber=${encodeURIComponent(mobileNumber)}`
      );
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ??
        axiosError.message ??
        "Failed to fetch user details.";
      return rejectWithValue(message);
    }
  }
);


export const updateUserDetails = createAsyncThunk<
  UpdateUserDetailsResponse,
  UpdateUserDetailsPayload,
  { rejectValue: string }
>(
  "admin/updateUserDetails",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/v1/admin/userDetails", payload);
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ??
        axiosError.message ??
        "Failed to update user details";
      return rejectWithValue(message);
    }
  }
);


export const blockUserFromApp = createAsyncThunk<
  UserDetailsResponse,
  { userId: string },
  { rejectValue: string }
>(
  "admin/blockUserFromApp",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `/v1/admin/blockUserFromApp?userId=${encodeURIComponent(userId)}`
      );
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ??
        axiosError.message ??
        "Failed to block user";
      return rejectWithValue(message);
    }
  }
);

export const unblockUserFromApp = createAsyncThunk<
  UserDetailsResponse,
  { userId: string },
  { rejectValue: string }
>(
  "admin/unblockUserFromApp",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `/v1/admin/unblockUserFromApp?userId=${encodeURIComponent(userId)}`
      );
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message ??
          "Failed to unblock user"
      );
    }
  }
);


export const clearUserCache = createAsyncThunk<
  { success: boolean },
  { telephone: string },
  { rejectValue: string }
>(
  "admin/clearUserCache",
  async ({ telephone }, { rejectWithValue }) => {
    console.log("telephone",telephone) 
    try {
      const res = await api.post(
        `/v1/admin/user/clearCache?telephone=${encodeURIComponent(telephone)}`
      );
      console.log("res",res)
      return res.data.result;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ??
          "Failed to clear user cache"
      );
    }
  }
);
