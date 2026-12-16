import { useEffect, useRef, type ComponentRef } from 'react'
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { eventById, money } from '@/data/rpc'
import { RrppBlock } from '@/components/Rrpp'
import { Btn, C, Label, MONO, Section, Title } from '@/components/ui'
import { Countdown } from '@/components/Countdown'

/** Una fecha: todas las entradas con su precio; cada una se compra en la ticketera o con un RRPP. */
export default function Evento() {
  const { id, rrpp } = useLocalSearchParams<{ id: string; rrpp?: string }>()
  const e = eventById(id)
  const top = useSafeAreaInsets().top
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  const rrppY = useRef(0)
  useEffect(() => { if (rrpp) setTimeout(() => scroll.current?.scrollTo({ y: rrppY.current, animated: true }), 350) }, [rrpp])
  if (!e) return null
  const goRrpp = () => scroll.current?.scrollTo({ y: rrppY.current, animated: true })

  return (
    <ScrollView ref={scroll} style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingBottom: 48 }}>
      <View style={st.cover}>
        <Image source={e.cover} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient colors={['rgba(2,4,10,0.2)', 'rgba(2,4,10,0.35)', C.ink]} style={StyleSheet.absoluteFill} />
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={[st.back, { top: top + 8 }]} accessibilityLabel="Volver"><Ionicons name="chevron-back" size={22} color={C.paper} /></Pressable>
        <View style={st.coverBody}>
          {e.logo ? <Image source={e.logo} style={{ width: 260, height: 90 }} contentFit="contain" contentPosition="left" /> : null}
          <Label color={e.accent}>{e.party}</Label>
          {e.logo ? null : <Title size={30}>{e.name}</Title>}
          <Text style={st.sub}>{e.sub}</Text>
        </View>
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <View style={st.facts}>
          <View style={st.fact}><Ionicons name="calendar" size={16} color={e.accent} /><View><Label style={{ fontSize: 9 }}>Fecha</Label><Text style={st.factV}>{e.dateLabel}</Text><Text style={st.factS}>{e.hours}</Text></View></View>
          <View style={st.fact}><Ionicons name="location" size={16} color={e.accent} /><View style={{ flex: 1 }}><Label style={{ fontSize: 9 }}>Dónde</Label><Text style={st.factV}>{e.venue}</Text><Text style={st.factS}>{e.address}</Text></View></View>
        </View>

        <View style={st.cd}><Label>Faltan</Label><Countdown to={e.startsAt} accent={e.accent} /></View>

        <Section label={`Venta oficial en ${e.vendor} · con RRPP sin service charge`} title="Entradas">
          {e.tickets.map((t) => (
            <View key={t.id} style={[st.ticket, t.extra && { opacity: 0.8 }]}>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={st.tName}>{t.name}</Text>
                {t.desc ? <Text style={st.tDesc}>{t.desc}</Text> : null}
                <Text style={[st.tPrice, { color: e.accent }]}>{money(t.price)}</Text>
              </View>
              <View style={{ gap: 6 }}>
                <Btn small color={e.accent} onPress={() => Linking.openURL(e.ticketsUrl)}>{t.extra ? 'Agregar' : e.vendor} ↗</Btn>
                {!t.extra ? <Btn small ghost color={e.accent} onPress={goRrpp}>RRPP</Btn> : null}
              </View>
            </View>
          ))}
        </Section>

        <View onLayout={(ev) => { rrppY.current = ev.nativeEvent.layout.y + 350 }}>
          <Section label="Sin service charge" title="RRPP" accent="oficiales">
            <RrppBlock event={e} />
          </Section>
        </View>
      </View>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  cover: { height: 360, justifyContent: 'flex-end' },
  back: { position: 'absolute', left: 14, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(2,4,10,0.6)', alignItems: 'center', justifyContent: 'center' },
  coverBody: { padding: 16, gap: 6 },
  sub: { color: C.soft, fontWeight: '700' },
  cd: { marginTop: 12, gap: 8, padding: 14, borderRadius: 14, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  facts: { flexDirection: 'row', gap: 8, marginTop: 6 },
  fact: { flex: 1, flexDirection: 'row', gap: 10, padding: 12, borderRadius: 14, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  factV: { color: C.paper, fontWeight: '900', fontSize: 15, marginTop: 2 },
  factS: { color: C.muted, fontFamily: MONO, fontSize: 10, marginTop: 2 },
  ticket: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  tName: { color: C.paper, fontWeight: '800', fontSize: 14 },
  tDesc: { color: C.muted, fontFamily: MONO, fontSize: 10.5 },
  tPrice: { fontWeight: '900', fontSize: 19, marginTop: 2 },
})
