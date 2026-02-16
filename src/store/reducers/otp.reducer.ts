import { createSlice } from "@reduxjs/toolkit";
import { getOtpDetails, type OtpDetailsResponse } from "../actions/otp.action";

interface OtpDetailsState {
  data: OtpDetailsResponse | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: OtpDetailsState = {
  data: null,
  status: "idle",
  error: null,
};

const otpDetailsSlice = createSlice({
  name: "otpDetails",
  initialState,
  reducers: {
    resetOtpDetails: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
    // 🔹 GET OTP DETAILS
      .addCase(getOtpDetails.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getOtpDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(getOtpDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { resetOtpDetails } = otpDetailsSlice.actions;
export default otpDetailsSlice.reducer;













// import { createSlice } from '@reduxjs/toolkit'
// import {
//   sendMobileOtp,
//   sendEmailOtp,
//   verifyMobileOtp,
//   verifyEmailOtp,
// } from '@/store/actions/otp.action'

// export type OtpStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

// export interface OtpState {
//   sendMobileStatus: OtpStatus
//   sendMobileError: string | null
//   sendEmailStatus: OtpStatus
//   sendEmailError: string | null
//   verifyMobileStatus: OtpStatus
//   verifyMobileError: string | null
//   verifyEmailStatus: OtpStatus
//   verifyEmailError: string | null
// }

// const initialState: OtpState = {
//   sendMobileStatus: 'idle',
//   sendMobileError: null,
//   sendEmailStatus: 'idle',
//   sendEmailError: null,
//   verifyMobileStatus: 'idle',
//   verifyMobileError: null,
//   verifyEmailStatus: 'idle',
//   verifyEmailError: null,
// }

// const otpSlice = createSlice({
//   name: 'otp',
//   initialState,
//   reducers: {
//     resetOtpState: () => initialState,
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(sendMobileOtp.pending, (state) => {
//         state.sendMobileStatus = 'loading'
//         state.sendMobileError = null
//       })
//       .addCase(sendMobileOtp.fulfilled, (state) => {
//         state.sendMobileStatus = 'succeeded'
//       })
//       .addCase(sendMobileOtp.rejected, (state, action) => {
//         state.sendMobileStatus = 'failed'
//         state.sendMobileError = action.payload ?? 'Failed to send mobile OTP'
//       })

//       .addCase(sendEmailOtp.pending, (state) => {
//         state.sendEmailStatus = 'loading'
//         state.sendEmailError = null
//       })
//       .addCase(sendEmailOtp.fulfilled, (state) => {
//         state.sendEmailStatus = 'succeeded'
//       })
//       .addCase(sendEmailOtp.rejected, (state, action) => {
//         state.sendEmailStatus = 'failed'
//         state.sendEmailError = action.payload ?? 'Failed to send email OTP'
//       })

//       .addCase(verifyMobileOtp.pending, (state) => {
//         state.verifyMobileStatus = 'loading'
//         state.verifyMobileError = null
//       })
//       .addCase(verifyMobileOtp.fulfilled, (state) => {
//         state.verifyMobileStatus = 'succeeded'
//       })
//       .addCase(verifyMobileOtp.rejected, (state, action) => {
//         state.verifyMobileStatus = 'failed'
//         state.verifyMobileError = action.payload ?? 'Failed to verify mobile OTP'
//       })

//       .addCase(verifyEmailOtp.pending, (state) => {
//         state.verifyEmailStatus = 'loading'
//         state.verifyEmailError = null
//       })
//       .addCase(verifyEmailOtp.fulfilled, (state) => {
//         state.verifyEmailStatus = 'succeeded'
//       })
//       .addCase(verifyEmailOtp.rejected, (state, action) => {
//         state.verifyEmailStatus = 'failed'
//         state.verifyEmailError = action.payload ?? 'Failed to verify email OTP'
//       })
//   },
// })

// export const { resetOtpState } = otpSlice.actions
// export default otpSlice.reducer
