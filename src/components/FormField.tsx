import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & { label: string; error?: string };

export function FormField({ label, error, ...input }: Props) {
  return (
    <View style={styles.field}>
      <Text>{label}</Text>
      <TextInput {...input} style={[styles.input, error ? styles.invalid : null]} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 12, gap: 4 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12 },
  invalid: { borderColor: '#DC2626' },
  error: { color: '#DC2626' },
});