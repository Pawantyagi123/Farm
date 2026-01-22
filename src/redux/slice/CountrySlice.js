import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi, userCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = userCropazeApi;

// Fetch Plots
export const fetchCountry = createAsyncThunk("country/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch country.");

    const res = await api.get(`/location/country`, {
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
export const addCountry = createAsyncThunk("country/add", async (countrydata, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch country.");
    const res = await api.post(`/location/country`, countrydata, {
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
export const updateCountry = createAsyncThunk("country/edit", async ({ slug, countrydata }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/location/country/${slug}`, countrydata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteCountry = createAsyncThunk("country/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a country.");

    const res = await api.delete(`/location/country/slug?slug=${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const countrySlice = createSlice({
  name: "countries",
  initialState: {
    country: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCountry.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.country = action.payload?.data?.results || [];
      })
      .addCase(fetchCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addCountry.fulfilled, (state, action) => {
        state.country.push(action.payload.data);
      })

      // Update
      .addCase(updateCountry.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.country.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.country[index] = updated;
      })

      // Delete
      .addCase(deleteCountry.fulfilled, (state, action) => {
        state.country = state.country.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default countrySlice.reducer;
