import {
  useNavigation as useRNNavigation,
  type NavigationProp,
  type ParamListBase,
} from '@react-navigation/native';
import { type AllScreens } from '@src/router/types';

export const useNavigation = () => {
  const navigation = useRNNavigation<NavigationProp<ParamListBase>>();

  return {
    navigate: <T extends keyof AllScreens>(
      screen: T,
      params?: AllScreens[T],
    ) => {
      navigation.navigate(screen as string, params as never);
    },
    replace: <T extends keyof AllScreens>(
      screen: T,
      params?: AllScreens[T],
    ) => {
      navigation.reset({
        index: 0,
        routes: [{ name: screen as string, params } as never],
      });
    },
    goBack: navigation.goBack,
    canGoBack: navigation.canGoBack,
    reset: navigation.reset,
    dispatch: navigation.dispatch,
  };
};
