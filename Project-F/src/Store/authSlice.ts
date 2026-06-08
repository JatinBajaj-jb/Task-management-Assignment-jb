import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || null,
    isAuthenticated: false,
  },
  reducers: {
    setToken:(state,action)=>{
        state.token=action.payload;
        state.isAuthenticated=true;
    }
  },
});

export const {setToken}=authSlice.actions;

export default authSlice.reducer;