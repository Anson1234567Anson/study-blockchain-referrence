import { View, Text, StyleSheet, FlatList } from 'react-native';

const MOCK_RECORDS = [
  { id: '1', date: '2026-04-08', duration: '16h 02m', type: '16:8', completed: true },
  { id: '2', date: '2026-04-07', duration: '14h 45m', type: '16:8', completed: false },
  { id: '3', date: '2026-04-06', duration: '18h 10m', type: '18:6', completed: true },
];

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_RECORDS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.record}>
            <View>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.type}>{item.type} Protocol</Text>
            </View>
            <View style={styles.right}>
              <Text style={styles.duration}>{item.duration}</Text>
              <View style={[styles.badge, item.completed ? styles.badgeGreen : styles.badgeGray]}>
                <Text style={styles.badgeText}>{item.completed ? 'Completed' : 'Partial'}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  record: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  date: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  type: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  duration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  badge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeGreen: {
    backgroundColor: '#D1FAE5',
  },
  badgeGray: {
    backgroundColor: '#E5E7EB',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
});
