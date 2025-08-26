import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    isLoggedIn: false,
    user: null,
    users: [],
  },
  reducers: {
    login: (state, action) => {
      const exists = state.users.find(
        (u) => u.email.toLowerCase() === action.payload.email.toLowerCase()
      );
      if (exists && exists.password === action.payload.password) {
        state.isLoggedIn = true;
        state.user = exists;
      }
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
    },
    register: (state, action) => {
      // check if user already exists
      const exists = state.users.find(
        (u) => u.email.toLowerCase() === action.payload.email.toLowerCase()
      );
      if (!exists) {
        state.users.push(action.payload);
      }
    },
  },
});

export const { login, logout, register } = userSlice.actions;

export default userSlice.reducer;
