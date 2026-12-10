import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { clearAdminToken, getAdminToken, setAdminToken } from "../../cms/admin_token";

export interface AuthUser {
  role: "admin" | "student";
  email?: string;
  name?: string;
}

interface AuthState {
  user: AuthUser | null;
}

// Stay logged in across reloads while the admin token is valid.
const initialState: AuthState = {
  user: getAdminToken() ? { role: "admin" } : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<AuthUser & { token?: string }>) => {
      const { token, ...user } = action.payload;
      if (token) setAdminToken(token);
      state.user = user;
    },
    logout: (state) => {
      clearAdminToken();
      state.user = null;
    },
  },
});
export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
