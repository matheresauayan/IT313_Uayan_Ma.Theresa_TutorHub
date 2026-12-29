import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; active: boolean; onPress: () => void };

export function FilterChip({ label, active, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.active]}>
      <Text style={active && styles.activeText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 8 },
  active: { backgroundColor: '#1E1B5E' },
  activeText: { color: '#fff' },
});