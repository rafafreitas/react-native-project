import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit';
import { IAuthState } from '@src/store/interfaces/IAuth';
import { ICustomer } from '@src/types';

type TLoginAction = {
  customer: ICustomer;
  token: string;
  remember: boolean;
  biometricsActivated: boolean;
};

type TIsLoggedAction = {
  isLogged: boolean;
};

type TSetBiometricAction = {
  biometricsActivated: boolean;
};

type TNotificationCodeAction = {
  code: string;
};

export const loginAction = createAsyncThunk(
  '@auth/login',
  async ({ customer, token, remember, biometricsActivated }: TLoginAction) => {
    return { customer, token, remember, biometricsActivated };
  },
);

export const setIsLogged = createAsyncThunk(
  '@auth/setIsLogged',
  async ({ isLogged }: TIsLoggedAction) => {
    return { isLogged };
  },
);

export const setBiometric = createAsyncThunk(
  '@auth/setBiometric',
  async ({ biometricsActivated }: TSetBiometricAction) => {
    return { biometricsActivated };
  },
);

export const setNotificationCode = createAsyncThunk(
  '@auth/setNotificationCode',
  async ({ code }: TNotificationCodeAction) => {
    return { code };
  },
);

const loginBuilder = (builder: ActionReducerMapBuilder<IAuthState>) => {
  builder.addCase(loginAction.fulfilled, (state, action) => {
    state.login = {
      rememberLogin: action.payload.remember,
      biometricsActivated: action.payload.biometricsActivated,
      username: action.payload.remember
        ? action.payload.customer.username
        : null,
    };
    state.authenticated = {
      ...state.authenticated,
      isLogged: true,
      session: {
        customer: action.payload.customer,
        token: action.payload.token,
      },
    };
  });
};

const setLoggedBuilder = (builder: ActionReducerMapBuilder<IAuthState>) => {
  builder.addCase(setIsLogged.fulfilled, (state, action) => {
    state.authenticated = {
      ...state.authenticated,
      isLogged: action.payload.isLogged,
    };
  });
};

const setBiometricBuilder = (builder: ActionReducerMapBuilder<IAuthState>) => {
  builder.addCase(setBiometric.fulfilled, (state, action) => {
    state.login = {
      ...state.login,
      biometricsActivated: action.payload.biometricsActivated,
    };
  });
};

const setNotificationCodeBuilder = (
  builder: ActionReducerMapBuilder<IAuthState>,
) => {
  builder.addCase(setNotificationCode.fulfilled, (state, action) => {
    state.notificationCode = action.payload.code;
  });
};

export {
  loginBuilder,
  setLoggedBuilder,
  setNotificationCodeBuilder,
  setBiometricBuilder,
};
