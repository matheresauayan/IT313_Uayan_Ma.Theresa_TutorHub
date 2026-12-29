import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings, useBookSession } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});
  const book = useBookSession();
  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const candidate = sessions.find((s) => s.id === route.params.sessionId);
  const booked = sessions.filter((s) => bookings.some((b) => b.session_id === s.id));
  const clash = candidate ? hasConflict(candidate, booked) : null;

  function submit() {
    const next: typeof errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'A student ID has 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Describe the topic in at least 5 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    book.mutate(
      { session_id: route.params.sessionId, student_id: studentId, topic: topic.trim() },
      {
        onSuccess: () => navigation.goBack(),
        onError: (e) =>
          Alert.alert('Not booked', 'code' in e && e.code === '23505'
            ? 'You already booked this session.'
            : 'Please check your connection and try again.'),
      },
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        {clash && (
          <Text style={styles.warning}>
            Schedule conflict: {clash.subject}, {clash.day} {clash.start_time} - {clash.end_time}
          </Text>
        )}
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId}
          keyboardType="number-pad" error={errors.studentId} />
        <FormField label="What do you need help with?" value={topic} onChangeText={setTopic}
          multiline error={errors.topic} />
        <PrimaryButton title={clash ? 'Book anyway' : 'Book'} onPress={submit} disabled={book.isPending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  form: { padding: 16 },
  warning: { backgroundColor: '#FEF3C7', padding: 12, borderRadius: 8, marginBottom: 12 },
});