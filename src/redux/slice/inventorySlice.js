import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";

const api = agricoreCropazeApi;

// Fetch Inventory
export const fetchInventory = createAsyncThunk(
  "inventory/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`/inventory`);
      return res.data;
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// add inventory
export const addInventory = createAsyncThunk(
  "inventory/add",
  async (inventorydata, { rejectWithValue }) => {
    try {
      const res = await api.post(`/inventory`, inventorydata);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// update inventory
export const updateInventory = createAsyncThunk(
  "inventory/edit",
  async ({ slug, inventorydata }, { rejectWithValue }) => {
    try {
      const res = await api.post(`/inventory/${slug}`, inventorydata);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteInventory = createAsyncThunk(
  "inventory/delete",
  async (slug, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/inventory/${slug}`);
      return { slug, ...res.data }; // return slug so we can update state
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    inventory: [ ],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.inventory = action.payload?.data?.results || [];
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addInventory.fulfilled, (state, action) => {
        state.inventory.push(action.payload.data);
      })

      // Update
      .addCase(updateInventory.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.inventory.findIndex((i) => i.slug === updated.slug);
        if (index !== -1) state.inventory[index] = updated;
      })

      // Delete
      .addCase(deleteInventory.fulfilled, (state, action) => {
        state.inventory = state.inventory.filter(
          (i) => i.slug !== action.payload.slug
        );
      });
  },
});

export default inventorySlice.reducer;
