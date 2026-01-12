import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    accessToken: "",
    refreshToken: "",
  },
  reducers: {
    setToken: (state, action) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;

      localStorage.setItem("access_token", state.accessToken);
      localStorage.setItem("refresh_token", state.refreshToken);
    },
  },
});

export const { setToken } = authSlice.actions;

export default authSlice.reducer;
