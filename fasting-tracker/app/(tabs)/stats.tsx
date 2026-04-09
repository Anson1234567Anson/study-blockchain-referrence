import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function StatsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>This Week</Text>
        <View style={styles.statRow}>
          <StatItem label="Fasts Completed" value="5" />
          <StatItem label="Avg Duration" value="15h 48m" />
        </View>
        <View style={styles.statRow}>
          <StatItem label="Longest Fast" value="18h 10m" />
          <StatItem label="Success Rate" value="83%" />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>All Time</Text>
        <View style={styles.statRow}>
          <StatItem label="Total Fasts" value="42" />
          <StatItem label="Total Hours" value="638h" />
        </View>
        <View style={styles.statRow}>
          <StatItem label="Current Streak" value="5 days" />
          <StatItem label="Best Streak" value="12 days" />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Preferred Protocol</Text>
        <Text style={styles.protocol}>16:8</Text>
        <Text style={styles.protocolSub}>Used in 78% of your fasts</Text>
      </View>
    </ScrollView>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  protocol: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF6B35',
    textAlign: 'center',
  },
  protocolSub: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
});
