import { ICustomer } from '@src/types';

export interface LoginResponse {
  data: {
    customer: ICustomer;
    token: string;
  };
}

/** Login mock: aceita qualquer usuário/senha não vazios. */
export async function Login(params: {
  username: string;
  password: string;
}): Promise<LoginResponse> {
  await new Promise<void>(r => setTimeout(r, 400));
  const { username, password } = params;
  if (!username?.trim() || !password) {
    throw new Error('Credenciais inválidas');
  }
  return {
    data: {
      customer: { id: '1', username: username.trim() },
      token: `mock-token-${Date.now()}`,
    },
  };
}
