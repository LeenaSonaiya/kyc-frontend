import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../utils/api";

export const submitKyc = createAsyncThunk("kyc/submit", async (data, thunkAPI) => {
  try {
    const res = await axios.post("/kyc", data, {
      headers: { "Content-Type": "application/json" },
    });
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Submission fail");
  }
});

export const getAllKyc = createAsyncThunk("kyc/getAll", async (_, thunkAPI) => {
  try {
    const res = await axios.get("/kyc/all");
    return res.data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || "Fetching failW");
  }
});

const kycSlice = createSlice({
  name: "kyc",
  initialState: {
    kycs: [],
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    resetStatus: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitKyc.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitKyc.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(submitKyc.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllKyc.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllKyc.fulfilled, (state, action) => {
        state.loading = false;
        state.kycs = action.payload;
      })
      .addCase(getAllKyc.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetStatus } = kycSlice.actions;
export default kycSlice.reducer;
