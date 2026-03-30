import { IConfigState } from '../interfaces/IConfig';

export const INITIAL_STATE: IConfigState = {
  language: 'pt',
  toggles: {
    loading: false,
    error: false,
    version: '',
    list: [],
  },
  netInfo: {
    details: {
      ipAddress: null,
      isConnectionExpensive: false,
    },
    isConnected: null,
    type: null,
  },
};
