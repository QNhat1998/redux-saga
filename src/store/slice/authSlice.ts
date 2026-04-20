import type { ILoginPayload, IUser } from "@/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  isLoggedIn: boolean;
  logging?: boolean;
  currentUser?: IUser;
}

const initialState: AuthState = {
  isLoggedIn: false,
  logging: false,
  currentUser: undefined,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, _action: PayloadAction<ILoginPayload>) => {
      state.logging = true;
    },
    loginSuccess: (state, action: PayloadAction<IUser>) => {
      state.currentUser = action.payload;
      state.isLoggedIn = true;
      state.logging = false;
    },
    logout: (state) => {
      state.currentUser = undefined;
      state.isLoggedIn = false;
      state.logging = false;
    },
  },
});

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
