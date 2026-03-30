import { ICustomer } from '@src/types';

export interface ILoginObj {
  rememberLogin: boolean;
  biometricsActivated: boolean;
  username: string | null;
}

export interface IAuthenticatedObj {
  isLogged: boolean;
  hasNotification: boolean;
  session: {
    customer: ICustomer | null;
    token: string | null;
  };
}

export interface IAuthState {
  flow: 'WELCOME' | 'REGISTER' | 'LOGIN';
  notificationCode: string | null;
  login: ILoginObj;
  authenticated: IAuthenticatedObj;
}
