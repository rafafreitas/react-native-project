import { type NativeStackScreenProps } from '@react-navigation/native-stack';

export type WelcomeStackParamList = {
  Welcome: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
};

export type WelcomeStackScreenProps<T extends keyof WelcomeStackParamList> =
  NativeStackScreenProps<WelcomeStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, T>;
