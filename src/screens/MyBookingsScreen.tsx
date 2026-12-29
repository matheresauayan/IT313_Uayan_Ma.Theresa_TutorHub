import { useCallback } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function MyBookingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data = [], isPending, isError, isRefetching, refetch } = useBookings();
  const { data: sessions = [] } = useSessions();


    const open = useCallback(
    (id: number) => navigation.navigate('SessionDetails', { sessionId: id }),
    [navigation],
  );

  if (isPending) return <StatusView loading />;
  if (isError) return <StatusView message="Could not load bookings." onRetry={() => refetch()} />;

  const booked = sessions.filter((s) => data.some((b) => b.session_id === s.id));
  const sections = days
    .map((day) => ({
      title: day,
      data: booked.filter((s) => s.day === day).sort((a, b) => a.start_time.localeCompare(b.start_time)),
    }))
    .filter((section) => section.data.length > 0);

  return (
    <SectionList
      contentContainerStyle={styles.list}
      sections={sections}
      keyExtractor={(s) => String(s.id)}
      refreshing={isRefetching}
      onRefresh={refetch}
      ListEmptyComponent={<Text>No bookings yet.</Text>}
      renderSectionHeader={({ section }) => <Text style={styles.header}>{section.title}</Text>}
      renderItem={({ item }) => (
                <SessionCard session={item} booked onPress={open} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  header: { fontWeight: 'bold', marginBottom: 6 },
});