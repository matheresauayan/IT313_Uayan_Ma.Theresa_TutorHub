import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BookSessionScreen } from '../screens/BookSessionScreen';
import { SessionDetailsScreen } from '../screens/SessionDetailsScreen';
import { AppTabs } from './AppTabs';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1E1B5E' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
      <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} />
      <Stack.Screen name="BookSession" component={BookSessionScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}