import { View } from 'react-native';
import { SessionCard } from './src/components/SessionCard';
import { sessions } from './src/data/sessions';

export default function App() {
  return (
    <View style={{ padding: 16, paddingTop: 60 }}>
      <SessionCard session={sessions[0]} booked={false} onPress={() => {}} />
    </View>
  );
}