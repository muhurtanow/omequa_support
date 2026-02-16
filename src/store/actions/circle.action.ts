import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import type { Circle } from '@/types/circle.type'
import { api } from '@/lib/axios'

export type SearchCircleParams = {
  phoneNumber: string;
};

export const createCircle = createAsyncThunk<
  Circle,     
  Circle,        
  { rejectValue: string }
>(
  'circles/createCircle',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post('/v1/admin/circle', payload);
      console.log(res);
      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>
      const message = axiosError.response?.data?.message ?? axiosError.message ?? 'Failed to create circle.'
      return rejectWithValue(message)
    }
  }
);


export const searchCircle = createAsyncThunk<
  Circle,
  { phoneNumber: string },
  { rejectValue: string }
>(
  "circles/searchCircle",
  async ({ phoneNumber }, { rejectWithValue }) => {
    try {
      const res = await api.get("/v1/admin/circles", {
         params: {
          phoneNumber,
        },
      });
      console.log(res.data) 

      if (!res.data?.result) {
        return rejectWithValue("Circle not found");
      }

      return res.data.result;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message ??
          axiosError.message ??
          "Failed to search circle"
      );
    }
  }
);


export const updateCircle = createAsyncThunk<
  Circle,
  Circle,
  { rejectValue: string }
>(
  'circles/updateCircle',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.put('/v1/admin/circle', payload)
      return res.data.result
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>
      return rejectWithValue(
        axiosError.response?.data?.message ??
          axiosError.message ??
          'Failed to update circle',
      )
    }
  }
);

export const ActiveCircle = createAsyncThunk<
  Circle,
  { circleId: string; active: boolean },
  { rejectValue: string }
>(
  'circles/activeCircle',
  async ({ circleId, active }, { rejectWithValue }) => {
    try {
      const res = await api.put(
        '/v1/admin/circle/active',
        null,
        {
          params: { circleId, active },
        }
      )

      return res.data.result
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>
      return rejectWithValue(
        axiosError.response?.data?.message ??
        axiosError.message ??
        'Failed to update active status'
      )
    }
  }
)