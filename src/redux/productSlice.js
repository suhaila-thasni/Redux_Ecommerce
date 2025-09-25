


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: null,
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProduct: (state, action) => {
      state.product = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearProduct: (state) => {
      state.product = null;
      state.error = null;
      state.loading = false;
    },
  },
});

export const { setProduct, setLoading, setError, clearProduct } = productSlice.actions;
export default productSlice.reducer;

