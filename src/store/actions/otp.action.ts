import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/lib/axios";
import type { AxiosError } from 'axios'

export interface GetOtpDetailsPayload {
  telephone: string;
}

export interface OtpDetailsResponse {
  id: number;
  mobileNumber: string;
  otp: string;
  createdAt: string;
  updatedAt: string;
}

export const getOtpDetails = createAsyncThunk<
  OtpDetailsResponse,
  GetOtpDetailsPayload,
  { rejectValue: string }
>(
  "otp/getOtpDetails",
  async ({ telephone }, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `/v1/admin/getOTPDetails?telephone=${encodeURIComponent(telephone)}`
      );
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>
      const message =
        axiosError.response?.data?.message ?? axiosError.message ?? 'Failed to fetch OTP details.'
      return rejectWithValue(message)
    }
  }
);





































// import { createAsyncThunk } from '@reduxjs/toolkit'
// import type { AxiosError } from 'axios'
// import { api } from '@/lib/axios'

// export type SendMobileOtpPayload = { mobile: string }
// export type SendEmailOtpPayload = { email: string }
// export type VerifyMobileOtpPayload = { mobile: string; otp: string }
// export type VerifyEmailOtpPayload = { email: string; otp: string }

// const extractErrorMessage = (error: unknown, fallback: string) => {
//   const axiosError = error as AxiosError<{ message?: string }>
//   return axiosError.response?.data?.message ?? axiosError.message ?? fallback
// }

// export const sendMobileOtp = createAsyncThunk<
//   unknown,
//   SendMobileOtpPayload,
//   { rejectValue: string }
// >('otp/sendMobileOtp', async (payload, { rejectWithValue }) => {
//   try {
//     const res = await api.post(`/otp/send/mobile?mobile=${encodeURIComponent(payload.mobile)}`);
//     return res.data;
//   } catch (error) {
//     return rejectWithValue(
//       extractErrorMessage(error, 'Failed to send OTP to mobile.')
//     );
//   }
// });

// export const sendEmailOtp = createAsyncThunk<
//   unknown,
//   SendEmailOtpPayload,
//   { rejectValue: string }
// >('otp/sendEmailOtp', async (payload, { rejectWithValue }) => {
//   try {
//     const res = await api.post(`/otp/send/email?email=${encodeURIComponent(payload.email)}`);
//     return res.data;
//   } catch (error) {
//     return rejectWithValue(
//       extractErrorMessage(error, 'Failed to send OTP to email.')
//     );
//   }
// });


// export const verifyMobileOtp = createAsyncThunk<
//   unknown,
//   VerifyMobileOtpPayload,
//   { rejectValue: string }
// >('otp/verifyMobileOtp', async (payload, { rejectWithValue }) => {
//   try {
//     const res = await api.post('/otp/verify/mobile', payload)
//     return res.data
//   } catch (error) {
//     return rejectWithValue(extractErrorMessage(error, 'Failed to verify mobile OTP.'))
//   }
// })

// export const verifyEmailOtp = createAsyncThunk<
//   unknown,
//   VerifyEmailOtpPayload,
//   { rejectValue: string }
// >('otp/verifyEmailOtp', async (payload, { rejectWithValue }) => {
//   try {
//     const res = await api.post('/otp/verify/email', payload)
//     return res.data
//   } catch (error) {
//     return rejectWithValue(extractErrorMessage(error, 'Failed to verify email OTP.'))
//   }
// })
