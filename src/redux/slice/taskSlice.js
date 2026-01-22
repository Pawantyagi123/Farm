import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { wfmCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


// const Api_Url = "https://z2ly6wfubzol2v26p3gfnhkrqe0pbrfh.lambda-url.ap-south-1.on.aws/api";
const api = wfmCropazeApi

// Fetch Plots
export const fetchTasks = createAsyncThunk("tasks/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await api.get(`/task`);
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
export const addTask = createAsyncThunk("tasks/add", async (taskdata, { rejectWithValue }) => {
  try {
    const res = await api.post(`/task`, taskdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Update Plot
export const updateTask = createAsyncThunk("tasks/edit", async ({ id, taskdata }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.post(`/task/${id}`, taskdata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Delete Plot
export const deleteTask = createAsyncThunk("tasks/delete", async (id, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to delete a task.");

    const res = await api.delete(`/task/${id}`);
    return { id, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// Slice
const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload?.data?.results || [];
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload.data);
      })

      // Update
      .addCase(updateTask.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.tasks.findIndex((p) => p.slug === updated.slug);
        if (index !== -1) state.tasks[index] = updated;
      })

      // Delete
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((p) => p.id !== action.payload.id);
      });
  },
});

export default taskSlice.reducer;
