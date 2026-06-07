import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: "",
  email: "",
  name: "",
  role: "",
  token: "",
};

export const userAuthSlice = createSlice({
  name: "userAuth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.id = action.payload.id;
      state.email = action.payload.email;
      state.name = action.payload.name;
      state.role = action.payload.role;
      state.token = action.payload.token;
    },
    clearUser: (state) => {
      state.id = "";
      state.email = "";
      state.name = "";
      state.role = "";
      state.token = "";
    },
  },
});

export const { setUser, clearUser } = userAuthSlice.actions;
export default userAuthSlice.reducer;
