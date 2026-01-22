import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { agricoreCropazeApi } from "../../api/axios";
// import { api } from "../../api/axios";


// const Api_Url = "https://z2ly6wfubzol2v26p3gfnhkrqe0pbrfh.lambda-url.ap-south-1.on.aws/api";

const api= agricoreCropazeApi
// fetch vendor
export const fetchVendor = createAsyncThunk("vendor/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await api.get(`/vendor`);
    return res.data;
  } catch (error) {
       if (error.response?.status === 401) {
        localStorage.clear();
        return rejectWithValue("Session expired. Please log in again.");
      }
      return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// add vendor
export const addVendor = createAsyncThunk("vendor/add", async (vendordata, { rejectWithValue }) => {
  try {
    const res = await api.post(`/vendor`, vendordata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// update vendor
export const updateVendor = createAsyncThunk("vendor/edit", async ({ slug, vendordata }, { rejectWithValue }) => {
  try {
    
    const res = await api.post(`/vendor/${slug}`, vendordata);
    return res.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

// delete vendor
export const deleteVendor = createAsyncThunk("vendor/delete", async (slug, { rejectWithValue }) => {
  try {
    
    const res = await api.delete(`/vendor/${slug}`);
    return { slug, ...res.data }; // return slug so we can update state
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});


const vendorSlice = createSlice({
  name: "vendor",
  initialState: {
    vendor: [
      {
    name: "Agro Fert Supplies",
    farm_slug: "green-valley-farm",
    category: "Fertilizer Supplier",
    phone: "9876543210",
    email: "contact@agrofert.com",
    address: "12 Market Road, Guntur, Andhra Pradesh",
    gst_pan: "37ABCDE1234F1Z5",
    payment_terms: "Net 30 days",
    last_purchase_date: "2025-10-15",
    total_purchase_value: 85000,
    vendor_rating: 4.5,
    active_status: "Active",
  },
  {
    name: "SeedGrow Pvt Ltd",
    farm_slug: "sunshine-fields",
    category: "Seed Supplier",
    phone: "9123456789",
    email: "sales@seedgrow.in",
    address: "Plot No. 45, Warangal Industrial Area, Telangana",
    gst_pan: "36FGHIJ5678K2L3",
    payment_terms: "Advance Payment",
    last_purchase_date: "2025-09-28",
    total_purchase_value: 62000,
    vendor_rating: 4.2,
    active_status: "Active",
  },
  {
    name: "CropCare Chemicals",
    farm_slug: "riverbank-farm",
    category: "Pesticide Supplier",
    phone: "9988776655",
    email: "support@cropcare.com",
    address: "No. 8, Agri Street, Mandya, Karnataka",
    gst_pan: "29KLMNO9101P4Q5",
    payment_terms: "Net 15 days",
    last_purchase_date: "2025-08-12",
    total_purchase_value: 45000,
    vendor_rating: 3.9,
    active_status: "Inactive",
  },
  {
    name: "Irrigo Systems",
    farm_slug: "evergreen-estate",
    category: "Irrigation Equipment",
    phone: "9090909090",
    email: "info@irrigo.com",
    address: "Nashik Highway, Nashik, Maharashtra",
    gst_pan: "27QRSTU2345V6W7",
    payment_terms: "Net 45 days",
    last_purchase_date: "2025-10-05",
    total_purchase_value: 120000,
    vendor_rating: 4.7,
    active_status: "Active",
  },
  {
    name: "OrganicFarm Inputs",
    farm_slug: "hilltop-organic-farm",
    category: "Organic Manure Supplier",
    phone: "9012345678",
    email: "hello@organicfarm.co.in",
    address: "Coimbatore Main Road, Tamil Nadu",
    gst_pan: "33XYZAB6789C1D2",
    payment_terms: "Cash on Delivery",
    last_purchase_date: "2025-09-10",
    total_purchase_value: 38000,
    vendor_rating: 4.3,
    active_status: "Active",
  },
    ],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchVendor.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVendor.fulfilled, (state, action) => {
        state.loading = false;
        state.vendor = action.payload?.data?.results || [];
      })
      .addCase(fetchVendor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addVendor.fulfilled, (state, action) => {
        state.vendor.push(action.payload.data);
      })

      // Update
      .addCase(updateVendor.fulfilled, (state, action) => {
        const updated = action.payload.data;
        const index = state.vendor.findIndex((v) => v.slug === updated.slug);
        if (index !== -1) state.vendor[index] = updated;
      })

      // Delete
      .addCase(deleteVendor.fulfilled, (state, action) => {
        state.vendor = state.vendor.filter((v) => v.slug !== action.payload.slug);
      });
  },
});

export default vendorSlice.reducer
