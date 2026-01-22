import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { wfmCropazeApi } from "../../api/axios";

// const Api_Url = "https://4xm2cqivprkgbgllnflxr7vgsa0rrnbj.lambda-url.ap-south-1.on.aws/api";
const Api_Url= wfmCropazeApi

export const fetchAttendance = createAsyncThunk("attendance/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch attendance.");

    const res = await wfmCropazeApi.get(`/attendance`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    if (error.response?.status === 401) {
      localStorage.clear();
      return rejectWithValue("Session expired. Please log in again.");
    }
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// add employe
export const addAttendance = createAsyncThunk(
  "attendance/add",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to add attendance.");

      const res = await Api_Url.post(`/attendance`, data, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // return the full created object from API
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


// Update farm
export const updateAttendence = createAsyncThunk("attendance/edit", async ({ id, data }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to update a attendance.");

    const res = await Api_Url.post(`/attendance/${id}`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const deleteAttendence = createAsyncThunk(
  "attendance/delete",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to delete attendance.");

      const res = await Api_Url.delete(`/attendance/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // return both id and maybe message if backend gives it
      return { id, message: res.data?.message };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


const attendSlice = createSlice({
  name: "attendance",
  initialState: {
    attendance: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.attendance = action.payload?.data?.results || [];
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addAttendance.fulfilled, (state, action) => {
             if (action.payload?.data) {
               state.attendance.push(action.payload.data);
             }
           })


      // Update
      .addCase(updateAttendence.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.attendance.findIndex((e) => e.id === updated.id);
        if (index !== -1) state.attendance[index] = updated;
      })

      // Delete
      .addCase(deleteAttendence.fulfilled, (state, action) => {
        state.attendance = state.attendance.filter((e) => e.id !== action.payload);
      })

  },
})

export default attendSlice.reducer