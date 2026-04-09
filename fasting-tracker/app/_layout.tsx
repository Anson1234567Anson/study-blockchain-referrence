import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FastingProvider } from '../components/FastingProvider';

export default function RootLayout() {
  return (
    <FastingProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </FastingProvider>
  );
}
