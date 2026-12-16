import { useState } from 'react'
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { LIVE } from '@/data/rpc'
import { C, Label, MONO, Section, Title } from '@/components/ui'

/** En vivo: lo que pasa esta noche. Quién está en la cabina y las notis que te llegan en plena pista (ejemplo). */
export default function EnVivo() {
  const top = useSafeAreaInsets().top
  const [notify, setNotify] = useState(true)
  const n = LIVE.now
  return (
    <ScrollView style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingTop: top + 12, paddingHorizontal: 16, paddingBottom: 40 }}>
      <View style={st.top}>
        <Title size={30}>Esta</Title><Title size={30} style={{ color: C.lime }}>noche</Title>
        <View style={st.live}><View style={st.dot} /><Label color={C.lime} style={{ fontSize: 9.5 }}>En vivo · {LIVE.venue}</Label></View>
      </View>

      <View style={st.now}>
        <Image source={n.photo} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.35)', '#000']} locations={[0.3, 0.6, 1]} style={StyleSheet.absoluteFill} />
        <View style={{ padding: 16, gap: 4 }}>
          <Label color={C.lime}>🎧 En la cabina ahora</Label>
          <Text style={st.dj}>{n.dj}</Text>
          <Text style={st.set}>{n.set} · {n.from} → {n.to}</Text>
          <View style={st.bar}><View style={[st.barIn, { width: `${n.progress * 100}%` }]} /></View>
        </View>
      </View>

      <View style={st.next}>
        <View><Label style={{ fontSize: 9 }}>Después</Label><Text style={st.nextT}>{LIVE.next.label}</Text></View>
        <Text style={st.nextAt}>{LIVE.next.at}</Text>
      </View>
      <View style={st.toggle}>
        <Ionicons name="notifications" size={16} color={C.lime} />
        <Text style={{ color: C.soft, flex: 1, fontSize: 13 }}>Avisame cuando cambia el DJ</Text>
        <Switch value={notify} onValueChange={setNotify} trackColor={{ true: C.lime, false: C.line2 }} thumbColor={C.paper} />
      </View>

      <Section label="Te llegó en plena pista" title="Esa noti que" accent="te la sube">
        {LIVE.inbox.map((m) => (
          <View key={m.id} style={st.noti}>
            <Text style={{ fontSize: 26 }}>{m.emoji}</Text>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={st.notiT}>{m.title}</Text><Text style={st.when}>{m.when}</Text></View>
              <Text style={st.notiB}>{m.body}</Text>
              <View style={st.where}><Ionicons name="location" size={12} color={C.lime} /><Text style={st.whereT}>Retiralo en: {m.where} · mostrá la app</Text></View>
            </View>
          </View>
        ))}
        <Text style={st.note}>Solo para quienes tienen la app. Sin QR: mostrás esta pantalla en el puesto.</Text>
      </Section>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, flexWrap: 'wrap' },
  live: { flexDirection: 'row', alignItems: 'center', gap: 6, marginLeft: 'auto', marginBottom: 4 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.blue },
  now: { marginTop: 14, height: 400, borderRadius: 22, overflow: 'hidden', justifyContent: 'flex-end', borderWidth: 1, borderColor: C.line2 },
  dj: { color: C.paper, fontWeight: '900', fontSize: 64, letterSpacing: -2, lineHeight: 64 },
  set: { color: 'rgba(255,255,255,0.75)', fontFamily: MONO, fontSize: 12 },
  bar: { height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.15)', marginTop: 8, overflow: 'hidden' },
  barIn: { height: 4, borderRadius: 2, backgroundColor: C.lime },
  next: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 14, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  nextT: { color: C.paper, fontWeight: '800', fontSize: 15, marginTop: 2 },
  nextAt: { color: C.muted, fontFamily: MONO, fontSize: 12 },
  toggle: { marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(157,255,0,0.45)', backgroundColor: 'rgba(157,255,0,0.07)' },
  noti: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: C.line },
  notiT: { color: C.paper, fontWeight: '900', fontSize: 14, flex: 1 },
  when: { color: C.muted, fontSize: 11 },
  notiB: { color: C.soft, fontSize: 13, lineHeight: 18 },
  where: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  whereT: { color: C.lime, fontFamily: MONO, fontSize: 10.5 },
  note: { color: C.muted, fontSize: 12 },
})
