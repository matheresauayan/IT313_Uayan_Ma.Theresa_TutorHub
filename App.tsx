import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SessionsScreen } from './src/screens/SessionsScreen';

export default function App() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1, paddingTop: 40 }}>
        <SessionsScreen />
      </View>
    </NavigationContainer>
  );
}