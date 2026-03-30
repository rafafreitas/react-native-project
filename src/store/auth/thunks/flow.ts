import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit';
import { IAuthState } from '@src/store/interfaces/IAuth';

type TSetFlow = {
  flow: 'WELCOME' | 'REGISTER' | 'LOGIN';
};

export const setFlow = createAsyncThunk(
  '@auth/setFlow',
  async ({ flow }: TSetFlow) => {
    return { flow };
  },
);

const flowBuilder = (builder: ActionReducerMapBuilder<IAuthState>) => {
  builder.addCase(setFlow.fulfilled, (state, action) => {
    state.flow = action.payload.flow;
  });
};

export default flowBuilder;
