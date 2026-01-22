import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = agricoreCropazeApi;

// Fetch Plots
export const fetchCrop = createAsyncThunk("crop/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch crop.");

    const res = await api.get(`/crop-type`, {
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
export const addCrop = createAsyncThunk("crop/add", async (cropdata, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch city.");
    const res = await api.post(`/crop-type`, cropdata, {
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
export const updateCrop = createAsyncThunk("crop/edit", async ({ slug, cropdata }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/crop-type/${slug}`, cropdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteCrop = createAsyncThunk("crop/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a city.");

    const res = await api.delete(`/crop-type/${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const cropSlice = createSlice({
  name: "cropes",
  initialState: {
    crop: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCrop.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCrop.fulfilled, (state, action) => {
        state.loading = false;
        state.crop = action.payload?.data?.results || [];
      })
      .addCase(fetchCrop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addCrop.fulfilled, (state, action) => {
        state.crop.push(action.payload.data);
      })

      // Update
      .addCase(updateCrop.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.crop.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.crop[index] = updated;
      })

      // Delete
      .addCase(deleteCrop.fulfilled, (state, action) => {
        state.crop = state.crop.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default cropSlice.reducer;
