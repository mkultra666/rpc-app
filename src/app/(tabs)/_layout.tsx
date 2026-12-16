import type { ColorValue } from 'react-native'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { C, MONO } from '@/components/ui'

type Icon = keyof typeof Ionicons.glyphMap
const icon = (name: Icon) => ({ color, size }: { color: ColorValue; size: number }) => <Ionicons name={name} color={color as string} size={size - 2} />

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: C.ink },
        tabBarStyle: { backgroundColor: '#050912', borderTopColor: C.line },
        tabBarActiveTintColor: C.lime,
        tabBarInactiveTintColor: C.muted,
        tabBarLabelStyle: { fontFamily: MONO, fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Fechas', tabBarIcon: icon('calendar') }} />
      <Tabs.Screen name="envivo" options={{ title: 'En vivo', tabBarIcon: icon('pulse') }} />
      <Tabs.Screen name="radio" options={{ title: 'Radio', tabBarIcon: icon('radio') }} />
      <Tabs.Screen name="vos" options={{ title: 'Vos', tabBarIcon: icon('person-circle') }} />
    </Tabs>
  )
}
