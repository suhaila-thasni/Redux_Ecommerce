




import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  product: [],
  loading: false,
  error: null,
};

export const fetchProducts = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    dispatch(setProduct(data));
  } catch (error) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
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
      state.product = [];
      state.error = null;
      state.loading = false;
    },
  },
});

export const { setProduct, setLoading, setError, clearProduct } = productSlice.actions;
export default productSlice.reducer;
