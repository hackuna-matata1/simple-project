import { configureStore } from "@reduxjs/toolkit";
import authSlice  from "../features/auth/slice/authSlice";
import darkMode from "../features/auth/slice/darkMode";

export default configureStore ({
    reducer: {
        auth: authSlice,
        darkMode:darkMode
    }
})
