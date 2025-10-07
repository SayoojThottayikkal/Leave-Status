import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import leaveReducer from "./leaveSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    leaves: leaveReducer,
  },
});
