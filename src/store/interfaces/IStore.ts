import { IAuthState } from './IAuth';
import { IConfigState } from './IConfig';

export interface IStore {
  auth: IAuthState;
  config: IConfigState;
}
