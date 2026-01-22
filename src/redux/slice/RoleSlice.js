import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { wfmCropazeApi } from "../../api/axios";

const api = wfmCropazeApi;

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Fetch Roles
export const fetchRole = createAsyncThunk(
  "role/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to fetch roles.");

      const res = await api.get(`/role`, {
        headers: getAuthHeader(),
      });
      return res.data; // API returns { status, message, data: { results: [...] } }
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Add Role
export const addRole = createAsyncThunk(
  "role/add",
  async (roledata, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to add a role.");

      const res = await api.post(`/role`, roledata, {
        headers: getAuthHeader(),
      });
      return res.data; // expect { data: { ...newRole } }
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Update Role
export const updateRole = createAsyncThunk(
  "role/edit",
  async ({ slug, roledata }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to update a role.");

      // Use PUT — change to POST if your API expects POST
      const res = await api.put(`/role/${slug}`, roledata, {
        headers: getAuthHeader(),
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

// Delete Role
export const deleteRole = createAsyncThunk(
  "role/delete",
  async (slug, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return rejectWithValue("You must be logged in to delete a role.");

      const res = await api.delete(`/role/${slug}`, {
        headers: getAuthHeader(),
      });
      // return slug explicitly so reducer can remove it
      return { slug, data: res.data };
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const roleSlice = createSlice({
  name: "roles",
  initialState: {
    role: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
     .addCase(fetchRole.pending, (state) => {
             state.loading = true;
           })
           .addCase(fetchRole.fulfilled, (state, action) => {
             state.loading = false;
             state.role = action.payload?.data?.results || [];
           })
           .addCase(fetchRole.rejected, (state, action) => {
             state.loading = false;
             state.error = action.payload;
           })

      // Add
      .addCase(addRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addRole.fulfilled, (state, action) => {
        state.loading = false;
        // API likely returns { data: { id, name, slug } }
        const newRole = action.payload?.data ?? action.payload;
        if (newRole) state.role.push(newRole);
      })
      .addCase(addRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error?.message;
      })

      // Update
      .addCase(updateRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload?.data ?? action.payload;
        if (!updated) return;
        const idx = state.role.findIndex((r) => r.slug === updated.slug);
        if (idx !== -1) state.role[idx] = updated;
        else state.role.push(updated); // fallback
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error?.message;
      })

      // Delete
      .addCase(deleteRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.loading = false;
        const slug = action.payload?.slug;
        if (slug) state.role = state.role.filter((r) => r.slug !== slug);
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error?.message;
      });
  },
});

export default roleSlice.reducer;
