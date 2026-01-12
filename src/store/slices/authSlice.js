
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const { username, password } = data;

      if (username !== "test" || password !== "test") {
        return rejectWithValue("Invalid username or password");
      }

      const fakeToken = `mock-token-${Date.now()}`;

      return {
        username,
        token: fakeToken
      };
    } catch (err) {
      return rejectWithValue("Invalid credentials");
    }
  }
);

const slice = createSlice({
  name: "auth",
  initialState: { user: null, loading: false, error: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (b) => {
    b.addCase(loginUser.pending, (s) => { s.loading = true; })
     .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        localStorage.setItem("token", a.payload.token);
     })
     .addCase(loginUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
     });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
