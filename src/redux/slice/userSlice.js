import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import {  userCropazeApi, wfmCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = userCropazeApi;

// Fetch Plots
export const fetchUsers = createAsyncThunk("users/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch state.");

    const res = await api.get(`/users`, {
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



// Update user
export const updateUser = createAsyncThunk("user/edit", async ({ id, data }, { rejectWithValue }) => {
  try {
     const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch state.");
    const res = await api.post(`/users/${id}`, data,{
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  }catch (error) {
    if (error.response?.status === 401) {
      localStorage.clear();
      return rejectWithValue("Session expired. Please log in again.");
    }
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});



// Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    user: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload?.data?.results || [];
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // Update
      .addCase(updateUser.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.user.findIndex((p) => p.id === updated.id);
        if (index !== -1) state.user[index] = updated;
      })

  },
});

export default userSlice.reducer;
