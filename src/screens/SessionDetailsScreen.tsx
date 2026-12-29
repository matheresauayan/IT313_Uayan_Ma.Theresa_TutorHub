import { useLayoutEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { data: sessions = [] } = useSessions();
  const session = sessions.find((s) => s.id === route.params.sessionId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: session?.subject ?? 'Session' });
  }, [navigation, session]);

  if (!session) return <Text>Session not found.</Text>;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{session.subject}</Text>
      <Text>{session.category} · {session.seats} seats</Text>
      <Text>{session.description}</Text>
      <Text>Tutor: {session.tutor}</Text>
      <Text>When: {session.day} {session.start_time} - {session.end_time}</Text>
      <Text>Where: {session.room}</Text>
      <Button title="Book session" color="#1E1B5E"
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: 'bold' },
});