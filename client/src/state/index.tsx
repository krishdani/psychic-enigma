import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  id: number;
  name?: string;
  email: string;
}

export interface InitialStateTypes {
  isSidebarCollapsed: boolean;
  isDarkMode: boolean;
  token: string | null;
  authUser: AuthUser | null;
}

const InitialState: InitialStateTypes = {
  isSidebarCollapsed: false,
  isDarkMode: false,
  token: null,
  authUser: null,
};

export const globalSlice = createSlice({
  name: "global",
  initialState: InitialState,
  reducers: {
    setIsSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.isSidebarCollapsed = action.payload;
    },
    setIsDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
    setCredentials: (state, action: PayloadAction<{ token: string; user: AuthUser }>) => {
      state.token = action.payload.token;
      state.authUser = action.payload.user;
    },
    logout: (state) => {
      state.token = null;
      state.authUser = null;
    },
  },
});

export const { setIsSidebarCollapsed, setIsDarkMode, setCredentials, logout } = globalSlice.actions;

export default globalSlice.reducer;
