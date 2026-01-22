import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { userCropazeApi } from '../../api/axios';

// Replace with your API endpoints
const LOGIN_URL = 'auth/login';
const SIGNUP_URL = 'auth/sign-up';

// Async thunk for login
export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            console.log(credentials, "credentials from thunk");
            const response = await userCropazeApi.post(`/${LOGIN_URL}`, credentials);
            console.log(response.data, "login response from thunk");
            localStorage.setItem("token", response.data?.data?.token);
            localStorage.setItem("user", JSON.stringify(response.data?.data?.user));
            return response.data?.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

// Async thunk for signup
export const signup = createAsyncThunk(
    'auth/sign-up',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await userCropazeApi.post(`/${SIGNUP_URL}`, userData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

const initialState = {
    user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
    success: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
            state.error = null;
            state.success= false;
            localStorage.clear();
        },
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                 state.success= true;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success= false;
            })
            // Signup
            .addCase(signup.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signup.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.success= true;
            })
            .addCase(signup.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success= false;
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

