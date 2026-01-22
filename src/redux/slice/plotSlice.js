import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = agricoreCropazeApi;

// Fetch Plots
export const fetchPlot = createAsyncThunk("plot/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await api.get(`/plot`);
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
export const addPlot = createAsyncThunk("plot/add", async (plotdata, { rejectWithValue }) => {
  try {
    const res = await api.post(`/plot`, plotdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Update Plot
export const updatePlot = createAsyncThunk("plot/edit", async ({ slug, plotdata }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/plot/${slug}`, plotdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deletePlot = createAsyncThunk("plot/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a plot.");

    const res = await api.delete(`/plot/${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const plotSlice = createSlice({
  name: "plots",
  initialState: {
    plot: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPlot.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPlot.fulfilled, (state, action) => {
        state.loading = false;
        state.plot = action.payload?.data?.results || [];
      })
      .addCase(fetchPlot.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addPlot.fulfilled, (state, action) => {
        state.plot.push(action.payload.data);
      })

      // Update
      .addCase(updatePlot.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.plot.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.plot[index] = updated;
      })

      // Delete
      .addCase(deletePlot.fulfilled, (state, action) => {
        state.plot = state.plot.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default plotSlice.reducer;
