import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '@src/modules/Auth';
import { screenOptions } from '@src/router/constants';
import {
  type AuthStackParamList,
  type AuthStackScreenProps,
} from '@src/router/stacks';

export type { AuthStackParamList, AuthStackScreenProps };

const { Navigator, Screen } = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Navigator screenOptions={screenOptions}>
      <Screen name="Login" component={LoginScreen} />
    </Navigator>
  );
};

export default AuthNavigator;
