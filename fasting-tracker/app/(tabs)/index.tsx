import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function TimerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Intermittent Fasting Timer</Text>
      <View style={styles.timerCircle}>
        <Text style={styles.timerText}>16:00:00</Text>
        <Text style={styles.timerLabel}>remaining</Text>
      </View>
      <View style={styles.infoRow}>
        <View style={styles.infoBlock}>
          <Text style={styles.infoValue}>16h</Text>
          <Text style={styles.infoLabel}>Fasting</Text>
        </View>
        <View style={styles.infoBlock}>
          <Text style={styles.infoValue}>8h</Text>
          <Text style={styles.infoLabel}>Eating</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Fast</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 40,
  },
  timerCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#FFF7F4',
    borderWidth: 6,
    borderColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  timerText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  timerLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 48,
    marginBottom: 48,
  },
  infoBlock: {
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  infoLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  button: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 64,
    paddingVertical: 16,
    borderRadius: 32,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
