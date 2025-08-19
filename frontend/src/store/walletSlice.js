// src/redux/walletSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wallets: [], // array of wallet objects
};

export const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWallets: (state, action) => {
      state.wallets = action.payload; // replace wallets with new data
    },
    addWallet: (state, action) => {
      state.wallets.push(action.payload); // add new wallet
    },
    updateWallet: (state, action) => {
      const index = state.wallets.findIndex(
        (w) => w._id === action.payload._id
      );
      if (index !== -1) {
        state.wallets[index] = action.payload; // replace the wallet
      }
    },
    deleteWallet: (state, action) => {
      state.wallets = state.wallets.filter((w) => w._id !== action.payload);
    },
    clearWallets: (state) => {
      state.wallets = [];
    },
  },
});

// Action creators
export const { setWallets, addWallet, updateWallet, deleteWallet, clearWallets } =
  walletSlice.actions;

export default walletSlice.reducer;
