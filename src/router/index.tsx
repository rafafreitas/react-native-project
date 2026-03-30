import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { navigationRef } from './navigationRef';
import { useAppSelector } from '@src/store/hooks';
import { type RootStackParamList } from './rootTypes';
import {
  WelcomeNavigator,
  AuthNavigator,
  HomeNavigator,
} from './navigators';

export type { RootStackParamList, RootStackScreenProps } from './rootTypes';

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

function Router() {
  const { i18n } = useTranslation('welcome');
  const { language } = useAppSelector(state => state.config);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [i18n, language]);

  return (
    <NavigationContainer ref={navigationRef}>
      <Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="WelcomeStack"
      >
        <Screen name="WelcomeStack" component={WelcomeNavigator} />
        <Screen name="AuthStack" component={AuthNavigator} />
        <Screen name="HomeStack" component={HomeNavigator} />
      </Navigator>
    </NavigationContainer>
  );
}

export default Router;
