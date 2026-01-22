import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi, userCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = userCropazeApi;

// Fetch Plots
export const fetchCity = createAsyncThunk("city/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch city.");

    const res = await api.get(`/location/city`, {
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
export const addCity = createAsyncThunk("city/add", async (citydata, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch city.");
    const res = await api.post(`/location/city`, citydata, {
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
export const updateCity = createAsyncThunk("city/edit", async ({ slug, citydata }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/location/city/${slug}`, citydata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteCity = createAsyncThunk("city/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a city.");

    const res = await api.delete(`/location/city/slug?slug=${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const citySlice = createSlice({
  name: "cities",
  initialState: {
    city: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCity.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCity.fulfilled, (state, action) => {
        state.loading = false;
        state.city = action.payload?.data?.results || [];
      })
      .addCase(fetchCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addCity.fulfilled, (state, action) => {
        state.city.push(action.payload.data);
      })

      // Update
      .addCase(updateCity.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.city.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.city[index] = updated;
      })

      // Delete
      .addCase(deleteCity.fulfilled, (state, action) => {
        state.city = state.city.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default citySlice.reducer;
