import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { userCropazeApi, wfmCropazeApi } from "../../api/axios";

// const Api_Url = "https://4xm2cqivprkgbgllnflxr7vgsa0rrnbj.lambda-url.ap-south-1.on.aws/api";
const Api_Url= userCropazeApi

export const fetchPermission = createAsyncThunk("adminPermission/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch attendance.");

    const res = await Api_Url.get(`/permissions`, {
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
export const addPermission = createAsyncThunk(
  "adminPermission/add",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to add attendance.");

      const res = await Api_Url.post(`/permissions`, data, {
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
export const updatePermission = createAsyncThunk("adminPermission/edit", async ({ slug, data }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to update a attendance.");

    const res = await Api_Url.post(`/permissions/${slug}`, data, {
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

export const deletePermission = createAsyncThunk(
  "adminPermission/delete",
  async (slug, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to delete attendance.");

      const res = await Api_Url.delete(`/permissions/${slug}`, {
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


const adminPermissionSlice = createSlice({
  name: "permissions",
  initialState: {
    permission: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPermission.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPermission.fulfilled, (state, action) => {
        state.loading = false;
        state.permission = action.payload?.data?.results || [];
      })
      .addCase(fetchPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addPermission.fulfilled, (state, action) => {
             if (action.payload?.data) {
               state.permission.push(action.payload.data);
             }
           })


      // Update
      .addCase(updatePermission.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.permission.findIndex((e) => e.id === updated.id);
        if (index !== -1) state.permission[index] = updated;
      })

      // Delete
      .addCase(deletePermission.fulfilled, (state, action) => {
        state.permission = state.permission.filter((e) => e.id !== action.payload);
      })

  },
})

export default adminPermissionSlice.reducer