import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: 'darkMode',
    initialState: {
        darkModes: false,
    },
    reducers: {

        toDark: (state) => {
            state.darkModes = true;
        },
        toLight: (state) => {
            state.darkModes = false;
        }
    }
})

export const { toDark, toLight } = authSlice.actions

export default authSlice.reducer