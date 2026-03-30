export type ILanguages = 'en' | 'es' | 'pt';

export interface INetInfoDetails {
  ipAddress?: string | null;
  isConnectionExpensive?: boolean;
}

export interface INetInfoObj {
  details?: INetInfoDetails | null;
  isConnected: boolean | null;
  type: string | null;
}

export interface TogglesObj {
  loading: boolean;
  error: boolean;
  version: string;
  list: unknown[];
}

export interface IConfigState {
  language: ILanguages;
  netInfo: INetInfoObj;
  toggles: TogglesObj;
}
