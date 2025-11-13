import { configureStore } from "@reduxjs/toolkit";
import RegisterUserReducer from "../slices/RegisterUserSlice";

export const store = configureStore({
    reducer: {
        RegisterUserReducer: RegisterUserReducer,
    },
});