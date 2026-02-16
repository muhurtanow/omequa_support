import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/lib/axios";

// 🔹 Resolve user by mobile number
export const fetchUserIdByMobile = createAsyncThunk<
  string,
  { mobileNumber: string },
  { rejectValue: string }
>(
  "payment/fetchUserIdByMobile",
  async ({ mobileNumber }, { rejectWithValue }) => {
    try {
      const res = await api.get("/v1/admin/userDetails", {
        params: { mobileNumber },
      });
      const userId = res.data.result?.userId;
      if (!userId) {
        throw new Error("User not found for the provided mobile number");
      }
      return userId;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || err.message || "Failed to fetch user"
      );
    }
  }
);

// 🔹 Fetch premium subscription
export const fetchPremiumSubscription = createAsyncThunk<
  any,
  { userId: string },
  { rejectValue: string }
>(
  "payment/fetchPremiumSubscription",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const res = await api.get("/v1/admin/premiumSubscription", {
        params: { userId },
      });
      return res.data.result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch subscription");
    }
  }
); 
