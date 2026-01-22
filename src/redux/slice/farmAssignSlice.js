import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi} from "../../api/axios";

const Api_Url = agricoreCropazeApi ; 


export const fetchFarmAssign = createAsyncThunk(
  "farmAssign/fetchFarmAssign",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to fetch employees.");

      const res = await Api_Url.get(`/assignments/farms`, {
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


//  Add assignFarm
export const addFarmAssign = createAsyncThunk(
  "farmAssign/addFarmAssign",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to add an employee.");

      const res = await Api_Url.post(`/assignments/farms`, data, {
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


export const updateFarmAssign = createAsyncThunk(
  "farmAssign/updateFarmAssign",
  async ({ slug, data }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to update an employee.");

      const res = await Api_Url.post(`/assignments/farms/${slug}`,data, {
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


const farmAssignSlice = createSlice({
  name: "farmAssign",
  initialState: {
    farmAssigns: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  Fetch Employees
      .addCase(fetchFarmAssign.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFarmAssign.fulfilled, (state, action) => {
        state.loading = false;
        state.farmAssigns = action.payload?.data?.results ;
      })
      .addCase(fetchFarmAssign.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //  Add Employee
      .addCase(addFarmAssign.fulfilled, (state, action) => {
        if (action.payload?.data) {
          state.farmAssigns.push(action.payload.data);
        }
      })

      //  Update Employee
      .addCase(updateFarmAssign.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.farmAssigns.findIndex((e) => e.slug === updated.slug);
        if (index !== -1) state.farmAssigns[index] = updated;
      })

  },
});

export default farmAssignSlice.reducer;
