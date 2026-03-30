import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_STATE } from './initialState';
import {
  loginBuilder,
  setLoggedBuilder,
  logoutBuilder,
  setBiometricBuilder,
  flowBuilder,
  setNotificationCodeBuilder,
} from './thunks';

export const authSlice = createSlice({
  name: 'auth',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: builder => {
    loginBuilder(builder);
    setLoggedBuilder(builder);
    logoutBuilder(builder);
    setBiometricBuilder(builder);
    flowBuilder(builder);
    setNotificationCodeBuilder(builder);
  },
});
