import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import {  wfmCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = wfmCropazeApi;

// Fetch Plots
export const fetchRolePermission = createAsyncThunk("permission/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch state.");

    const res = await api.get(`/user-role-permissions`, {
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

// Add Plot
export const addRolePermission = createAsyncThunk("permission/add", async (data, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch finance.");
    const res = await api.post(`/user-role-permissions`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Update Plot
export const updateRolePermission = createAsyncThunk("permission/edit", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/user-role-permissions/${id}`, data);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteRolePermission = createAsyncThunk("permission/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a plot.");

    const res = await api.delete(`/user-role-permissions/${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const rolePermissionSlice = createSlice({
  name: "rolePermissions",
  initialState: {
    rolePermission: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchRolePermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRolePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.rolePermission = action.payload?.data?.results || [];
      })
      .addCase(fetchRolePermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addRolePermission.fulfilled, (state, action) => {
        state.rolePermission.push(action.payload.data);
      })

      // Update
      .addCase(updateRolePermission.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.rolePermission.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.rolePermission[index] = updated;
      })

      // Delete
      .addCase(deleteRolePermission.fulfilled, (state, action) => {
        state.rolePermission = state.rolePermission.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default rolePermissionSlice.reducer;
