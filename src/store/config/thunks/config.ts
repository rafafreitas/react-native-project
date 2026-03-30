import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit';
import {
  IConfigState,
  INetInfoDetails,
} from '@src/store/interfaces/IConfig';

interface NetInfoPayload {
  details?: INetInfoDetails | null;
  isConnected: boolean | null;
  type: string | null;
}

export const setNetInfo = createAsyncThunk(
  '@config/setNetInfo',
  async ({ details, isConnected, type }: NetInfoPayload) => {
    return { details, isConnected, type };
  },
);

const configBuilder = (builder: ActionReducerMapBuilder<IConfigState>) => {
  builder.addCase(setNetInfo.fulfilled, (state, action) => {
    state.netInfo = {
      ...state.netInfo,
      details: action.payload.details,
      isConnected: action.payload.isConnected,
      type: action.payload.type,
    };
  });
};

export default configBuilder;
