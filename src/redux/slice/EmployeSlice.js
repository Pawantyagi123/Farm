import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { employeApi, wfmCropazeApi } from "../../api/axios";

const Api_Url = wfmCropazeApi ; 

// Fetch Employees
export const fetchEmploye = createAsyncThunk(
  "employe/fetchEmploye",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to fetch employees.");

      const res = await Api_Url.get(`/employee`, {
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


//  Add Employee
export const addEmploye = createAsyncThunk(
  "employe/addEmploye",
  async (employedata, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to add an employee.");

      const res = await Api_Url.post(`/employee`, employedata, {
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

// Update Employee (should use PUT/PATCH, not POST)
export const updateEmploye = createAsyncThunk(
  "employe/updateEmploye",
  async ({ id, employedata }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to update an employee.");

      const res = await Api_Url.post(`/employee/${id}`, employedata, {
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

//  Delete Employee
export const deleteEmploye = createAsyncThunk(
  "employe/deleteEmploye",
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to delete an employee.");

      const res = await Api_Url.delete(`/employee/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return { id, ...res.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const employeSlice = createSlice({
  name: "employe",
  initialState: {
    employe: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  Fetch Employees
      .addCase(fetchEmploye.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmploye.fulfilled, (state, action) => {
        state.loading = false;
        state.employe = action.payload?.data?.results ;
      })
      .addCase(fetchEmploye.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //  Add Employee
      .addCase(addEmploye.fulfilled, (state, action) => {
        if (action.payload?.data) {
          state.employe.push(action.payload.data);
        }
      })

      //  Update Employee
      .addCase(updateEmploye.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.employe.findIndex((e) => e.id === updated.id);
        if (index !== -1) state.employe[index] = updated;
      })

      //  Delete Employee
      .addCase(deleteEmploye.fulfilled, (state, action) => {
        state.employe= state.employe.filter((e) => e.id !== action.payload.id);
      });
  },
});

export default employeSlice.reducer;
