import { useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '../components/FormField';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});

  function submit() {
    const next: typeof errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'A student ID has 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Describe the topic in at least 5 characters.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      Alert.alert('Booked', 'Your request was received.');
      navigation.goBack();
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId}
          keyboardType="number-pad" error={errors.studentId} />
        <FormField label="What do you need help with?" value={topic} onChangeText={setTopic}
          multiline error={errors.topic} />
        <Button title="Book" color="#1E1B5E" onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  form: { padding: 16 },
});