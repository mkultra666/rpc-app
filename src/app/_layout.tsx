import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { C } from '@/components/ui'

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.ink } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="evento/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="notificaciones" options={{ presentation: 'card' }} />
      </Stack>
    </>
  )
}
