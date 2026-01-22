import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { userCropazeApi } from "../../api/axios";

export const fetchFinance = createAsyncThunk("finance/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch finance.");

    const res = await userCropazeApi.get(`/transactions`, {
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


export const addFinance = createAsyncThunk(
  "finance/add",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to add finance.");

      const res = await userCropazeApi.post(`/transactions`, data, {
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

export const updateFinance = createAsyncThunk("finance/edit", async ({ id, data }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to update a attendance.");

    const res = await userCropazeApi.post(`/transactions/${id}`, data, {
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

const financeSlice = createSlice({
  name: "finance",
  initialState: {
    finance: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchFinance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFinance.fulfilled, (state, action) => {
        state.loading = false;
        state.finance = action.payload?.data?.results || [];
      })
      .addCase(fetchFinance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addFinance.fulfilled, (state, action) => {
             if (action.payload?.data) {
               state.finance.push(action.payload.data);
             }
           })


      // Update
      .addCase(updateFinance.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.finance.findIndex((e) => e.id === updated.id);
        if (index !== -1) state.finance[index] = updated;
      })

  },
})

export default financeSlice.reducer