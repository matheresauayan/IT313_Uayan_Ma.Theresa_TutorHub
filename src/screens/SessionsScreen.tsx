import { FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { Category } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

const categories: (Category | 'All')[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const sessions = useSessions();
  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);
  const visible = filterSessions(sessions, query, category);

  return (
    <View style={styles.screen}>
      <TextInput style={styles.search} placeholder="Search subject or tutor" value={query} onChangeText={setQuery} />
      <ScrollView horizontal style={styles.chips} showsHorizontalScrollIndicator={false}>
        {categories.map((c) => (
          <FilterChip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
        ))}
        <FilterChip label="Clear" active={false} onPress={clear} />
      </ScrollView>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={<Text style={styles.count}>{visible.length} sessions</Text>}
        ListEmptyComponent={<Text>No sessions match your search.</Text>}
        renderItem={({ item }) => (
          <SessionCard session={item} booked={false}
            onPress={(id) => navigation.navigate('SessionDetails', { sessionId: id })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  search: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 10 },
  chips: { flexGrow: 0, marginBottom: 10 },
  count: { color: '#666', marginBottom: 8 },
}); 