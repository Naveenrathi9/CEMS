import { configureStore } from '@reduxjs/toolkit';
import authReducer, { AuthState } from './slices/authSlice';
import { loadState, saveState } from '@/utils/sessionStorage';
import menuReducer from './slices/menuSlice';

export interface PreLoadState {
  auth: AuthState;
}

const preloadedState: PreLoadState = {
  auth: loadState()?.authState || {
    isAuthenticated: false,
    user: null,
    userRole: null,
    token: null,
    userState: null, // Add missing property
    currentDrilldownState: null, // Add missing property
  },
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    menu: menuReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();
  saveState(state.auth);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;