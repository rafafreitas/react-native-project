import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_STATE } from './initialState';
import { configBuilder, languageBuilder } from './thunks';

export const configSlice = createSlice({
  name: 'config',
  initialState: INITIAL_STATE,
  reducers: {},
  extraReducers: builder => {
    configBuilder(builder);
    languageBuilder(builder);
  },
});
