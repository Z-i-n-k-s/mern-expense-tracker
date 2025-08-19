import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import walletReducer from "./walletSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    wallet: walletReducer,
  },
});
