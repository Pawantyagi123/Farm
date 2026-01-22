import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi, userCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


const api = userCropazeApi;

// Fetch Plots
export const fetchState = createAsyncThunk("state/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch state.");

    const res = await api.get(`/location/state`, {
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
export const addState = createAsyncThunk("state/add", async (statedata, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch finance.");
    const res = await api.post(`/location/state`, statedata, {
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
export const updateState = createAsyncThunk("state/edit", async ({ slug, statedata }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/location/state/${slug}`, statedata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteState = createAsyncThunk("state/delete", async (slug, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a plot.");

    const res = await api.delete(`/location/state/slug?slug=${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const stateSlice = createSlice({
  name: "states",
  initialState: {
    state: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchState.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchState.fulfilled, (state, action) => {
        state.loading = false;
        state.state = action.payload?.data?.results || [];
      })
      .addCase(fetchState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addState.fulfilled, (state, action) => {
        state.state.push(action.payload.data);
      })

      // Update
      .addCase(updateState.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.state.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.state[index] = updated;
      })

      // Delete
      .addCase(deleteState.fulfilled, (state, action) => {
        state.state = state.state.filter((p) => p.slug !== action.payload.slug);
      });
  },
});

export default stateSlice.reducer;
