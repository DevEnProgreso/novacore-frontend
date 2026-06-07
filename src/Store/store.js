import { configureStore } from "@reduxjs/toolkit";
import userAuthReducer from "./userAuthSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    userAuthStore: userAuthReducer,
    cartStore: cartReducer,
  },
});
