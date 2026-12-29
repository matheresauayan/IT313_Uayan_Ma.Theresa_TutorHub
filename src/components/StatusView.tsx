import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

type Props = { loading?: boolean; message?: string; retryLabel?: string; onRetry?: () => void };

export function StatusView({ loading, message, retryLabel = 'Retry', onRetry }: Props) {
  return (
    <View style={styles.box}>
      {loading && <ActivityIndicator size="large" color="#1E1B5E" />}
      {message ? <Text>{message}</Text> : null}
      {onRetry && <Button title={retryLabel} color="#1E1B5E" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
});