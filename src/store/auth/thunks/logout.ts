import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit';
import { IAuthState } from '@src/store/interfaces/IAuth';

export const logoutAction = createAsyncThunk('@auth/logout', async () => {
  return true;
});

const logoutBuilder = (builder: ActionReducerMapBuilder<IAuthState>) => {
  builder.addCase(logoutAction.fulfilled, state => {
    state.authenticated = {
      isLogged: false,
      hasNotification: false,
      session: {
        customer: null,
        token: null,
      },
    };
  });
};

export default logoutBuilder;
