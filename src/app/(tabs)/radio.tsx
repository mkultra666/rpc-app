import { useState } from 'react'
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { SC_PROFILE, SC_USER_API } from '@/data/rpc'
import { ScPlayer } from '@/components/ScPlayer'
import { Btn, C, Label, Title } from '@/components/ui'

const TOTAL_SETS = 58 // sets públicos de Javi en SoundCloud (15/12/2026)
const widget = (start: number, auto: boolean) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(SC_USER_API)}&color=%23168bff&auto_play=${auto}&start_track=${start}&visual=true&show_comments=false&hide_related=true`

/** Radio RPC: el archivo de sets de Javier Bússola, en modo random. */
export default function Radio() {
  const top = useSafeAreaInsets().top
  const [start, setStart] = useState(() => Math.floor(Math.random() * TOTAL_SETS))
  const [auto, setAuto] = useState(false)
  return (
    <ScrollView style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingTop: top + 12, paddingHorizontal: 16, paddingBottom: 40, gap: 12 }}>
      <Label color={C.blue}>Radio RPC · 24 h</Label>
      <Title size={34} accent="RPC">Radio</Title>
      <Text style={st.p}>El archivo histórico de sets de Javier Bússola sonando en modo random. +30 años de música.</Text>
      <View style={st.player}><ScPlayer key={`${start}-${auto}`} src={widget(start, auto)} /></View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Btn style={{ flex: 1 }} onPress={() => { setStart(Math.floor(Math.random() * TOTAL_SETS)); setAuto(true) }} icon={<Ionicons name="shuffle" size={16} color={C.ink} />}>Otro set al azar</Btn>
        <Btn ghost color="#FF7700" onPress={() => Linking.openURL(SC_PROFILE)}>SoundCloud ↗</Btn>
      </View>
      <Text style={st.note}>En la app sigue sonando con el celular bloqueado.</Text>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  p: { color: C.soft, fontSize: 14, lineHeight: 20 },
  player: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: C.line, backgroundColor: C.panel },
  note: { color: C.muted, fontSize: 12 },
})
