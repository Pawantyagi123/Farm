import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi} from "../../api/axios";

const Api_Url = agricoreCropazeApi ; 

// Fetch Employees
export const fetchPlotAssign = createAsyncThunk(
  "plotAssign/fetchPlotAssign",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to fetch employees.");

      const res = await Api_Url.get(`/assignments/plots`, {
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
  }
);


//  Add assignPlot
export const addPlotAssign = createAsyncThunk(
  "plotAssign/addPlotAssign",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to add an employee.");

      const res = await Api_Url.post(`/assignments/plots`, data, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updatePlotAssign = createAsyncThunk(
  "plotAssign/updatePlotAssign",
  async ({id, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to update an employee.");

      const res = await Api_Url.post(`/assignments/plots/${id}`,data, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


const plotAssignSlice = createSlice({
  name: "plotAssign",
  initialState: {
    plotAssigns: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  Fetch Employees
      .addCase(fetchPlotAssign.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlotAssign.fulfilled, (state, action) => {
        state.loading = false;
        state.plotAssigns = action.payload?.data?.results ;
      })
      .addCase(fetchPlotAssign.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //  Add Employee
      .addCase(addPlotAssign.fulfilled, (state, action) => {
        if (action.payload?.data) {
          state.plotAssigns.push(action.payload.data);
        }
      })

      //  Update Employee
      .addCase(updatePlotAssign.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.plotAssigns.findIndex((e) => e.id === updated.id);
        if (index !== -1) state.plotAssigns[index] = updated;
      })

  },
});

export default plotAssignSlice.reducer;
