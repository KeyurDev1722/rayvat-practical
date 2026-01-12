
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await axios.get("https://dummyjson.com/products?limit=100");
    return res.data.products;
  }
);

const slice = createSlice({
  name: "products",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.fulfilled, (s, a) => {
      s.list = a.payload;
      s.status = "success";
    });
  }
});

export default slice.reducer;
