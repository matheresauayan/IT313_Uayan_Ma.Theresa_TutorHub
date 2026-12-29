import { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TutorSession } from '@/types/tutoring';

type Props = { session: TutorSession; booked: boolean; conflict?: boolean; onPress: (id: number) => void };

function Card({ session, booked, conflict, onPress }: Props) {
  return (
    <Pressable onPress={() => onPress(session.id)} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.circle, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject[0]}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{session.subject}</Text>
        {booked && <Text style={styles.badge}>Booked</Text>}
        {conflict && <Text style={styles.conflict}>Conflict</Text>}
        <Text style={styles.meta}>{session.category} · {session.day} {session.start_time}</Text>
        <Text numberOfLines={2}>{session.description}</Text>
      </View>
    </Pressable>
  );
}

export const SessionCard = memo(Card);
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', gap: 12, padding: 14, marginBottom: 10, borderRadius: 12, backgroundColor: '#fff',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 2 },
    }),
  },
  pressed: { opacity: 0.7 },
  circle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  body: { flex: 1, gap: 2 },
  title: { fontSize: 16, fontWeight: 'bold' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#FBBF24', borderRadius: 8, paddingHorizontal: 8, fontSize: 12 },
  meta: { color: '#666' },
  conflict: { color: '#DC2626', fontSize: 12 },
});