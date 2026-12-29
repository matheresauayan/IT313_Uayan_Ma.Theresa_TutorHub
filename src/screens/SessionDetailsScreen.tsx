import { useLayoutEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings, useCancelBooking, useCheckIn } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { getPosition, hasReminder, toggleReminder } from '@/services/device';
import { distanceM } from '@/utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const session = sessions.find((s) => s.id === route.params.sessionId);
  const booking = bookings.find((b) => b.session_id === route.params.sessionId);
  const cancel = useCancelBooking();
  const checkIn = useCheckIn();
  const [reminding, setReminding] = useState(() => hasReminder(route.params.sessionId));

  useLayoutEffect(() => {
    navigation.setOptions({ title: session?.subject ?? 'Session' });
  }, [navigation, session]);

  if (!session) return <Text>Session not found.</Text>;
  const current = session;

  async function handleCheckIn(bookingId: number) {
    try {
      const coords = await getPosition();
      if (!coords) return Alert.alert('Location', 'Allow location to check in.');
      const meters = distanceM(coords.latitude, coords.longitude, current.lat, current.lng);
      if (meters > 200) return Alert.alert('Too far', `You are ${Math.round(meters)} m away. Move closer.`);
      await checkIn.mutateAsync(bookingId);
    } catch {
      Alert.alert('Check-in failed', 'Turn on location and internet, then try again.');
    }
  }

  async function handleReminder() {
    try {
      setReminding(await toggleReminder(current));
    } catch {
      Alert.alert('Reminder', 'Allow notifications, or test this in the preview APK.');
    }
  }

  function confirmCancel(bookingId: number) {
    Alert.alert('Cancel booking?', current.subject, [
      { text: 'Keep' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancel.mutate(bookingId, { onError: () => Alert.alert('Could not cancel.') }),
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>{session.subject}</Text>
      <Text>{session.category} · {session.seats} seats</Text>
      <Text>{session.description}</Text>
      <Text>Tutor: {session.tutor}</Text>
      <Text>When: {session.day} {session.start_time} - {session.end_time}</Text>
      <Text>Where: {session.room}</Text>
      {booking ? (
        <>
          {booking.checked_in
            ? <Text style={styles.checked}>Checked in</Text>
            : <PrimaryButton title="Check in" disabled={checkIn.isPending}
                onPress={() => handleCheckIn(booking.id)} />}
          <PrimaryButton title={reminding ? 'Cancel reminder' : 'Remind me'} onPress={handleReminder} />
          <PrimaryButton title="Cancel booking" disabled={cancel.isPending}
            onPress={() => confirmCancel(booking.id)} />
        </>
      ) : (
        <PrimaryButton title="Book session"
          onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: 'bold' },
  checked: { color: '#16A34A', fontWeight: 'bold' },
});