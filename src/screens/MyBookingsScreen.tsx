import { FlatList, Text } from 'react-native';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';

export function MyBookingsScreen() {
  const { data = [], isPending, isError, isRefetching, refetch } = useBookings();
  const { data: sessions = [] } = useSessions();

  if (isPending) return <StatusView loading />;
  if (isError) return <StatusView message="Could not load bookings." onRetry={() => refetch()} />;

  return (
    <FlatList
      data={data}
      keyExtractor={(b) => String(b.id)}
      refreshing={isRefetching}
      onRefresh={refetch}
      ListEmptyComponent={<Text>No bookings yet.</Text>}
      renderItem={({ item }) => <Text>{sessions.find((s) => s.id === item.session_id)?.subject}</Text>}
    />
  );
}