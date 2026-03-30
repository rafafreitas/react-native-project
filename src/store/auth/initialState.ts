import { IAuthState } from '../interfaces/IAuth';

export const INITIAL_STATE: IAuthState = {
  flow: 'WELCOME',
  notificationCode: null,
  login: {
    rememberLogin: false,
    biometricsActivated: false,
    username: null,
  },
  authenticated: {
    isLogged: false,
    hasNotification: false,
    session: {
      customer: null,
      token: null,
    },
  },
};
