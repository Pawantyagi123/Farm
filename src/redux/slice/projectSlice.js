import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { userCropazeApi, wfmCropazeApi } from "../../api/axios";

// const Api_Url = "https://4xm2cqivprkgbgllnflxr7vgsa0rrnbj.lambda-url.ap-south-1.on.aws/api";
const Api_Url= userCropazeApi

export const fetchProject = createAsyncThunk("project/fetch", async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to fetch attendance.");

    const res = await Api_Url.get(`/project-modules`, {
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

// add employe
export const addProject = createAsyncThunk(
  "project/add",
  async (data, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to add attendance.");

      const res = await Api_Url.post(`/project-modules`, data, {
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


// Update farm
export const updateProject = createAsyncThunk("project/edit", async ({ slug, data }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return rejectWithValue("You must be logged in to update a attendance.");

    const res = await Api_Url.post(`/project-modules/${slug}`, data, {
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

export const deleteProject = createAsyncThunk(
  "project/delete",
  async (slug, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token)
        return rejectWithValue("You must be logged in to delete a project.");

      const res = await Api_Url.delete(`/project-modules/${slug}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // return slug so reducer can remove it
      return {
        slug,
        message: res.data?.message || "Deleted successfully",
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);



const projectSlice = createSlice({
  name: "projects",
  initialState: {
    project: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProject.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProject.fulfilled, (state, action) => {
        state.loading = false;
        state.project = action.payload?.data?.results || [];
      })
      .addCase(fetchProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addProject.fulfilled, (state, action) => {
             if (action.payload?.data) {
               state.project.push(action.payload.data);
             }
           })


      // Update
      .addCase(updateProject.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.project.findIndex((e) => e.id === updated.slug);
        if (index !== -1) state.project[index] = updated;
      })

      // Delete
      .addCase(deleteProject.fulfilled, (state, action) => {
  state.project = state.project.filter(
    (e) => e.slug !== action.payload.slug
  );
})

  },
})

export default projectSlice.reducer