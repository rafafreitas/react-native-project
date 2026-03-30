import { type RootStackParamList } from './rootTypes';
import {
  type WelcomeStackParamList,
  type AuthStackParamList,
  type HomeStackParamList,
} from './stacks';

export type AllScreens = RootStackParamList &
  WelcomeStackParamList &
  AuthStackParamList &
  HomeStackParamList;
