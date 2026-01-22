import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { overviewApi, userCropazeApi } from "../../api/axios";

export const fetchOverview = createAsyncThunk(
    'overview/fetchOverview',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) return rejectWithValue("You must be logged in to fetch overview.");
            const response = await userCropazeApi.get('/overview');
            return response.data;
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.clear();
                return rejectWithValue("Session expired. Please log in again.");
            }
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


const overviewSlice = createSlice({
    name: 'overview',
    initialState: {
        data: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

            .addCase(fetchOverview.pending, (state) => {
                state.loading = true;
                state.error = null;
            }
            )
            .addCase(fetchOverview.fulfilled, (state, action) => {
                state.loading = false;

                state.data = action.payload;
            }
            )
            .addCase(fetchOverview.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            }
            );
    },
});
export default overviewSlice.reducer;
