import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '@src/modules/Home';
import { screenOptions } from '@src/router/constants';
import {
  type HomeStackParamList,
  type HomeStackScreenProps,
} from '@src/router/stacks';

export type { HomeStackParamList, HomeStackScreenProps };

const { Navigator, Screen } = createNativeStackNavigator<HomeStackParamList>();

const HomeNavigator = () => {
  return (
    <Navigator screenOptions={screenOptions}>
      <Screen name="Home" component={HomeScreen} />
    </Navigator>
  );
};

export default HomeNavigator;
