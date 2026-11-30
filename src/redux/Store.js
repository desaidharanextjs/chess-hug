import { configureStore } from "@reduxjs/toolkit";
import landingReducer from "./LandingSlice";


export const store = configureStore({
  reducer: {
    landing: landingReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});


export const getState = () => store.getState();