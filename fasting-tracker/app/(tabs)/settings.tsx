import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useState } from 'react';

const PROTOCOLS = ['12:12', '14:10', '16:8', '18:6', '20:4', '24:0'];

export default function SettingsScreen() {
  const [selectedProtocol, setSelectedProtocol] = useState('16:8');
  const [notifications, setNotifications] = useState(true);
  const [reminderSound, setReminderSound] = useState(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fasting Protocol</Text>
        <View style={styles.protocolGrid}>
          {PROTOCOLS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.protocolChip, selectedProtocol === p && styles.protocolChipActive]}
              onPress={() => setSelectedProtocol(p)}
            >
              <Text style={[styles.protocolText, selectedProtocol === p && styles.protocolTextActive]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Enable Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ true: '#FF6B35' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Reminder Sound</Text>
          <Switch
            value={reminderSound}
            onValueChange={setReminderSound}
            trackColor={{ true: '#FF6B35' }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <TouchableOpacity style={styles.dangerButton}>
          <Text style={styles.dangerButtonText}>Clear All Records</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
    gap: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  protocolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  protocolChip: {
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  protocolChipActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  protocolText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  protocolTextActive: {
    color: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rowLabel: {
    fontSize: 15,
    color: '#374151',
  },
  dangerButton: {
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  dangerButtonText: {
    color: '#EF4444',
    fontWeight: '600',
    fontSize: 15,
  },
});
