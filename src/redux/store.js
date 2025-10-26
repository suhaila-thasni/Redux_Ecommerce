

// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "../redux/cartSlices"; 
// import productReducer from "../redux/productSlice"; 
// import authReducer from "../redux/authSlice"; 

// export const store = configureStore({
//   reducer: {
//     cart: cartReducer,
//     products: productReducer,
//     auth: authReducer,
//   },
// });


import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/cartSlices";
import productReducer from "../redux/productSlice";
import authReducer from "../redux/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    auth: authReducer,
  },
});









