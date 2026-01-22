import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi } from "../../api/axios";
// import {api} from "../../api/axios";

const Api_Url = agricoreCropazeApi;

// Fetch Farms
export const fetchFarms = createAsyncThunk(
  "farms/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to fetch farms.");

      const res = await Api_Url.get(`/farms`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      // If token expired or unauthorized, clear localStorage
      if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


// add farms
export const addFarms = createAsyncThunk("farms/add", async (farmdata, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to add a farm.");

    const res = await agricoreCropazeApi.post(`/farms`, farmdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Update farm
export const updateFarm = createAsyncThunk("farm/edit", async ({ slug, farmdata }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to update a farm.");

    const res = await agricoreCropazeApi.post(`/farms/${slug}`, farmdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});


const farmSlice = createSlice({
  name: "farms",
  initialState: {
    farms: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchFarms.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFarms.fulfilled, (state, action) => {
        state.loading = false;
        state.farms = action.payload?.data?.results || [];
      })
      .addCase(fetchFarms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addFarms.fulfilled, (state, action) => {
        state.farms.push(action.payload.data);
      })

      // Update
      .addCase(updateFarm.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.farms.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.farms[index] = updated;
      })
  },
})

export default farmSlice.reducer