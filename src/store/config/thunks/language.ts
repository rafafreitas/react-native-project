import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit';
import { IConfigState, ILanguages } from '@src/store/interfaces/IConfig';

interface LanguagePayload {
  language: ILanguages;
}

export const setLanguage = createAsyncThunk(
  '@config/setLanguage',
  async ({ language }: LanguagePayload) => {
    return { language };
  },
);

const languageBuilder = (builder: ActionReducerMapBuilder<IConfigState>) => {
  builder.addCase(setLanguage.fulfilled, (state, action) => {
    state.language = action.payload.language;
  });
};

export default languageBuilder;
