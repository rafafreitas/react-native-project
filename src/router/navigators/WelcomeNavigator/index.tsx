import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { WelcomeScreen } from '@src/modules/Welcome';
import { screenOptions } from '@src/router/constants';
import {
  type WelcomeStackParamList,
  type WelcomeStackScreenProps,
} from '@src/router/stacks';

export type { WelcomeStackParamList, WelcomeStackScreenProps };

const { Navigator, Screen } =
  createNativeStackNavigator<WelcomeStackParamList>();

const WelcomeNavigator = () => {
  return (
    <Navigator screenOptions={screenOptions}>
      <Screen name="Welcome" component={WelcomeScreen} />
    </Navigator>
  );
};

export default WelcomeNavigator;
