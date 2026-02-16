import { createSlice } from "@reduxjs/toolkit";
import {
  ActiveCircle,
  createCircle,
  searchCircle,
  updateCircle,
} from "../actions/circle.action";
import type { Circle } from "@/types/circle.type";

export type CirclesStatus = "idle" | "loading" | "succeeded" | "failed";

export interface CirclesState {
  data: Circle[];
  selected: Circle | null;
  status: CirclesStatus;
  error: string | null;
  createStatus: CirclesStatus;
  createError: string | null;
  updateStatus: CirclesStatus;
  updateError: string | null;
  activeStatus: CirclesStatus;
  activeError: string | null;
}

const initialState: CirclesState = {
  data: [],
  selected: null,
  status: "idle",
  error: null,

  createStatus: "idle",
  createError: null,

  updateStatus: "idle",
  updateError: null,

  activeStatus: "idle",
  activeError: null,
};

const circleSlice = createSlice({
  name: "circles",
  initialState,
  reducers: {
    clearSelectedCircle: (state) => {
      state.selected = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔹 CREATE CIRCLE
      .addCase(createCircle.pending, (state) => {
        state.createStatus = "loading";
        state.createError = null;
      })
      .addCase(createCircle.fulfilled, (state, action) => {
        state.createStatus = "succeeded";
        state.data.push(action.payload);
      })
      .addCase(createCircle.rejected, (state, action) => {
        state.createStatus = "failed";
        state.createError = action.payload ?? "Failed to create circle.";
      })

      // 🔹 GET / SEARCH CIRCLE
      .addCase(searchCircle.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.selected = null;
      })
      .addCase(searchCircle.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selected = action.payload;
      })
      .addCase(searchCircle.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Failed to fetch circle";
        state.selected = null;
      })
      // 🔹 UPDATE CIRCLE
      .addCase(updateCircle.pending, (state) => {
        state.updateStatus = "loading";
        state.updateError = null;
      })
      .addCase(updateCircle.fulfilled, (state, action) => {
        state.updateStatus = "succeeded";

        state.data = state.data.map((c) =>
          c.circleId === action.payload.circleId ? action.payload : c
        );
        state.selected = action.payload;
      })
      .addCase(updateCircle.rejected, (state, action) => {
        state.updateStatus = "failed";
        state.updateError = action.payload ?? "Update failed";
      })

      // 🔹 ACTIVE CIRCLE
      .addCase(ActiveCircle.pending, (state) => {
        state.activeStatus = "loading";
        state.activeError = null;
      })
      .addCase(ActiveCircle.fulfilled, (state, action) => {
        state.activeStatus = "succeeded";
        state.selected = action.payload;
        
        const index = state.data.findIndex(
          (c) => c.circleId === action.payload.circleId
        );

        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })
      .addCase(ActiveCircle.rejected, (state, action) => {
        state.activeStatus = "failed";
        state.activeError = action.payload ?? "Failed to fetch active circle";
        state.selected = null;
      });
  },
});

export const { clearSelectedCircle } = circleSlice.actions;
export default circleSlice.reducer;
