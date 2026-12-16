import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { EVENTS, IG_URL, money } from '@/data/rpc'
import { Btn, C, Label, MONO, Section, Title } from '@/components/ui'
import { Countdown } from '@/components/Countdown'
import { unreadCount, useUnread } from '@/data/inbox'

/** Fechas: la próxima en grande y el resto abajo. */
export default function Fechas() {
  const top = useSafeAreaInsets().top
  const unread = unreadCount(useUnread())
  const next = EVENTS[0]
  const from = Math.min(...next.tickets.filter((t) => !t.extra).map((t) => t.price))
  return (
    <ScrollView style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingTop: top + 8, paddingHorizontal: 16, paddingBottom: 40 }}>
      <View style={st.header}>
        <Image source={require('../../../assets/rpc/logo-blanco.png')} style={{ width: 92, height: 50 }} contentFit="contain" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable onPress={() => Linking.openURL(IG_URL)} style={st.ig} accessibilityLabel="Instagram de RPC"><Ionicons name="logo-instagram" size={20} color={C.paper} /></Pressable>
          <Pressable onPress={() => router.push('/notificaciones')} style={st.ig} accessibilityLabel={`Avisos, ${unread} sin leer`}>
            <Ionicons name="notifications" size={20} color={C.paper} />
            {unread ? <View style={st.badge}><Text style={st.badgeT}>{unread}</Text></View> : null}
          </Pressable>
        </View>
      </View>

      <Label color={C.lime} style={{ marginTop: 14 }}>● Próxima fecha</Label>
      <Pressable onPress={() => router.push(`/evento/${next.id}`)} style={st.hero}>
        <Image source={next.cover} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
        <LinearGradient colors={['transparent', 'rgba(2,4,10,0.55)', C.ink]} locations={[0.35, 0.65, 1]} style={StyleSheet.absoluteFill} />
        <View style={st.heroBody}>
          <Label color={next.accent}>{next.party}</Label>
          {next.logo ? <Image source={next.logo} style={{ width: 280, height: 92 }} contentFit="contain" contentPosition="left" /> : <Title size={34}>{next.name}</Title>}
          <Text style={st.meta}>{next.dateLabel} · {next.venue} · {next.hours}</Text>
          <View style={st.count}>
            <Countdown to={next.startsAt} />
            <View style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center' }}><Label style={{ fontSize: 9 }}>Desde</Label><Text style={st.price}>{money(from)}</Text></View>
          </View>
        </View>
      </Pressable>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
        <Btn style={{ flex: 1 }} color={next.accent} onPress={() => router.push(`/evento/${next.id}`)} icon={<Ionicons name="ticket" size={15} color={C.ink} />}>Entradas</Btn>
        <Btn style={{ flex: 1 }} ghost color={next.accent} onPress={() => router.push({ pathname: '/evento/[id]', params: { id: next.id, rrpp: '1' } })} icon={<Ionicons name="logo-whatsapp" size={15} color={next.accent} />}>RRPP</Btn>
      </View>

      <Section label="Lo que viene" title="Más" accent="fechas">
        {EVENTS.slice(1).map((e) => (
          <Pressable key={e.id} onPress={() => router.push(`/evento/${e.id}`)} style={st.row}>
            <Image source={e.flyer} style={st.thumb} contentFit="cover" />
            <View style={{ flex: 1, gap: 4 }}>
              <Label color={e.accent}>{e.dateLabel}</Label>
              <Text style={st.rowTitle}>{e.name}</Text>
              <Countdown to={e.startsAt} compact accent={e.accent} />
              <Text style={st.rowMeta}>{e.venue} · desde {money(Math.min(...e.tickets.filter((t) => !t.extra).map((t) => t.price)))}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={C.muted} />
          </Pressable>
        ))}
      </Section>

      <Pressable onPress={() => router.push('/notificaciones')} style={st.first}>
        <Ionicons name="notifications" size={18} color={C.lime} />
        <Text style={st.firstText}>Fechas nuevas, tandas y cada post de Instagram te llegan primero acá, antes que a nadie.</Text>
        <Ionicons name="chevron-forward" size={16} color={C.lime} />
      </Pressable>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: { position: 'absolute', top: -5, right: -5, minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 4, backgroundColor: '#FF3B4E', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.ink },
  badgeT: { color: '#fff', fontSize: 10, fontWeight: '900' },
  ig: { width: 40, height: 40, borderRadius: 10, borderWidth: 1, borderColor: C.line2, alignItems: 'center', justifyContent: 'center' },
  hero: { marginTop: 10, height: 470, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: C.line2, justifyContent: 'flex-end' },
  heroBody: { padding: 16, gap: 6 },
  meta: { color: C.soft, fontFamily: MONO, fontSize: 11 },
  count: { flexDirection: 'row', gap: 6, marginTop: 8 },
  countBox: { width: 54, paddingVertical: 8, alignItems: 'center', borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: C.line },
  countN: { color: C.paper, fontWeight: '900', fontSize: 20 },
  price: { color: C.paper, fontWeight: '900', fontSize: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 14, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  thumb: { width: 64, height: 80, borderRadius: 8 },
  rowTitle: { color: C.paper, fontWeight: '900', fontSize: 16, textTransform: 'uppercase' },
  rowMeta: { color: C.muted, fontSize: 12 },
  first: { marginTop: 24, flexDirection: 'row', gap: 10, alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(157,255,0,0.4)', backgroundColor: 'rgba(157,255,0,0.06)' },
  firstText: { color: C.soft, flex: 1, fontSize: 13 },
})
