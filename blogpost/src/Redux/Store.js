import { configureStore } from "@reduxjs/toolkit";
import blogreducer from "../Redux/BlogSlice";

export const store = configureStore({
  reducer: {
    blogproduct: blogreducer,
  },
});

export default store;