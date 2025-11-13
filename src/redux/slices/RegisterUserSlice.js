import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { showToast } from "../../utils/toaster";

export const RegisterUser = createAsyncThunk(
  "auth/registerUser",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/GetUserSendOTP",
        payload
      );
      showToast(res.data.message, "success");
      return res.data; // just return, even if not used in reducer
    } catch (error) {
      showToast(
        error.response?.data?.message || "Something went wrong",
        "error"
      );
      return rejectWithValue(error.response?.data);
    }
  }
);

export const VerifyOTP = createAsyncThunk(
  "auth/verifyOTP",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/OTPVerification",
        payload
      );
      showToast(res.data.message, "success");
      return res.data;
    } catch (error) {
      showToast(
        error.response?.data?.message || "OTP verification failed",
        "error"
      );
      return rejectWithValue(error.response?.data);
    }
  }
);


export const submitUsername = createAsyncThunk(
  "auth/submitUser",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/submitUsername",
        payload
      );
      // showToast(res.data.message, "success");
      return res.data;
    } catch (error) {
      showToast(
        error.response?.data?.message || "There was some issue. Please try after some time.",
        "error"
      );
      return rejectWithValue(error.response?.data);
    }
  }
);


const RegisterUserSlice = createSlice({
  name: "RegisterUser",
  initialState: {
    loading: false,
    user: {},
    error: null,
    usercred: null,
  },
  extraReducers: (builder) => {

    builder.addCase(VerifyOTP.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(VerifyOTP.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });

    builder.addCase(VerifyOTP.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Invalid OTP";
    });


    builder.addCase(submitUsername.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(submitUsername.fulfilled, (state, action) => {
      state.loading = false;
      state.usercred = action.payload;
    });

    builder.addCase(submitUsername.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Error while creating the user.";
    });
  },
});

export default RegisterUserSlice.reducer;
