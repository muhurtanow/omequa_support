import { createSlice } from "@reduxjs/toolkit";
import {
  fetchPremiumSubscription,
  fetchUserIdByMobile,
} from "../actions/payment.action";

export type Status = "idle" | "loading" | "succeeded" | "failed";

interface PaymentState {
  userId: string | null;
  subscription: any | null;
  subscriptionStatus: Status;
  userLookupStatus: Status;
  error: string | null;
}

const initialState: PaymentState = {
  userId: null,
  subscription: null,
  subscriptionStatus: "idle",
  userLookupStatus: "idle",
  error: null,
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    clearPaymentState: (state) => {
      state.userId = null;
      state.subscription = null;
      state.subscriptionStatus = "idle";
      state.userLookupStatus = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 🔹 USER LOOKUP
    builder
      .addCase(fetchUserIdByMobile.pending, (state) => {
        state.userLookupStatus = "loading";
        state.error = null;
        state.userId = null;
        state.subscription = null;
        state.subscriptionStatus = "idle";
      })
      .addCase(fetchUserIdByMobile.fulfilled, (state, action) => {
        state.userLookupStatus = "succeeded";
        state.userId = action.payload;
      })
      .addCase(fetchUserIdByMobile.rejected, (state, action) => {
        state.userLookupStatus = "failed";
        state.error = action.payload || "Failed to resolve user";
      });

    // 🔹 SUBSCRIPTION
    builder
      .addCase(fetchPremiumSubscription.pending, (state) => {
        state.subscriptionStatus = "loading";
        state.error = null;
      })
      .addCase(fetchPremiumSubscription.fulfilled, (state, action) => {
        state.subscriptionStatus = "succeeded";
        state.subscription = action.payload || null; 
        state.userId = action.payload?.userId || state.userId; 
      })
      .addCase(fetchPremiumSubscription.rejected, (state, action) => {
        state.subscriptionStatus = "failed";
        state.error = action.payload || "Subscription fetch failed";
      });
  },
});

export const { clearPaymentState } = paymentSlice.actions;
export default paymentSlice.reducer;
