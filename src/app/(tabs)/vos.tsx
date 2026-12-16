import { useEffect, useState } from 'react'
import { Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import QRCode from 'react-native-qrcode-svg'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { IG_URL, LEVELS, ME, STAMPS, levelFor } from '@/data/rpc'
import { C, Card, Label, MONO, Section, Title } from '@/components/ui'

/** QR de ingreso único por persona. El código cambia cada 30 s para que una captura no sirva.
 *  TODO PRODUCCIÓN: firmado (TOTP con una clave de la cuenta) y validado sin señal por la app de la puerta. */
function useEntryCode() {
  const [slot, setSlot] = useState(() => Math.floor(Date.now() / 30_000))
  const [left, setLeft] = useState(30)
  useEffect(() => {
    const t = setInterval(() => { const now = Date.now(); setSlot(Math.floor(now / 30_000)); setLeft(30 - Math.floor((now / 1000) % 30)) }, 1000)
    return () => clearInterval(t)
  }, [])
  return { value: `rpc://ingreso/${ME.memberId}/${slot.toString(36)}`, left }
}

const PREFS = [
  ['fechas', 'Fechas nuevas', 'Te enterás antes que nadie'],
  ['preventas', 'Tandas y preventas', 'Cuando abre cada tanda'],
  ['instagram', 'Posts de Instagram', 'Cada vez que publicamos'],
  ['vivo', 'En vivo', 'Quién está en la cabina'],
  ['regalos', 'Regalos de la noche', 'Sorteos y upgrades en plena pista'],
] as const

/** Vos: perfil, QR de ingreso, pasaporte y avisos. */
export default function Vos() {
  const top = useSafeAreaInsets().top
  const code = useEntryCode()
  const n = STAMPS.length
  const { cur, next } = levelFor(n)
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ fechas: true, preventas: true, instagram: true, vivo: true, regalos: true })
  const years = new Set(STAMPS.map((s) => s.year)).size

  return (
    <ScrollView style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingTop: top + 12, paddingHorizontal: 16, paddingBottom: 48 }}>
      {/* perfil */}
      <View style={st.profile}>
        <View style={st.avatar}><Text style={st.avatarT}>{ME.name.split(' ').map((w) => w[0]).join('')}</Text></View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={st.name}>{ME.name}</Text>
          <Text style={st.handle}>{ME.handle} · en la pista desde {ME.since}</Text>
          <Label color={C.lime} style={{ fontSize: 9.5, marginTop: 2 }}>Nivel {cur.name}</Label>
        </View>
      </View>

      {/* QR de ingreso */}
      <Card style={st.qrCard}>
        <Label color={C.blue}>Tu QR de ingreso</Label>
        <View style={st.qr}><QRCode value={code.value} size={190} color={C.ink} backgroundColor={C.paper} /></View>
        <Text style={st.member}>{ME.memberId}</Text>
        <Text style={st.qrNote}>Uno solo, a tu nombre. Mostralo en la puerta: funciona sin señal.</Text>
        <Label style={{ fontSize: 9 }}>Se renueva en {code.left} s · una captura no sirve</Label>
      </Card>

      {/* pasaporte */}
      <Section label="Pasaporte" title="Tus" accent="noches">
        <Card style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View><Text style={st.big}>{n}</Text><Label style={{ fontSize: 9 }}>sellos</Label></View>
            <View><Text style={st.big}>{years}</Text><Label style={{ fontSize: 9 }}>años distintos</Label></View>
            <View style={{ alignItems: 'flex-end' }}><Text style={[st.big, { color: C.lime }]}>{cur.name}</Text><Label style={{ fontSize: 9 }}>tu nivel</Label></View>
          </View>
          {next ? (
            <>
              <View style={st.bar}><View style={[st.barIn, { width: `${Math.min(100, ((n - cur.min) / (next.min - cur.min)) * 100)}%` }]} /></View>
              <Text style={st.small}>Te faltan {next.min - n} noches para {next.name}: {next.perks.join(' · ')}</Text>
            </>
          ) : null}
        </Card>
        <View style={st.stamps}>
          {STAMPS.map((s, i) => (
            <View key={i} style={[st.stamp, { borderColor: s.color }]}>
              <Text style={[st.stampYear, { color: s.color }]}>{s.year}</Text>
              <Text style={st.stampParty} numberOfLines={2}>{s.party}</Text>
            </View>
          ))}
          <View style={[st.stamp, st.stampNext]}><Ionicons name="add" size={18} color={C.muted} /><Text style={st.stampParty}>Año Nuevo</Text></View>
        </View>
        <Text style={st.small}>Cada noche suma un sello al entrar con tu QR. Tus fiestas pasadas se van a sumar solas desde tus compras en Passline.</Text>
        <View style={{ gap: 6 }}>
          {LEVELS.map((l) => (
            <View key={l.name} style={[st.level, l.name === cur.name && { borderColor: C.lime }]}>
              <Text style={[st.levelName, l.name === cur.name && { color: C.lime }]}>{l.name}</Text>
              <Text style={st.levelPerks}>{l.min}+ noches · {l.perks.join(' · ')}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* avisos */}
      <Section label="Avisos" title="Qué te" accent="llega">
        {PREFS.map(([k, t, d]) => (
          <View key={k} style={st.pref}>
            <View style={{ flex: 1 }}><Text style={st.prefT}>{t}</Text><Text style={st.small}>{d}</Text></View>
            <Switch value={prefs[k]} onValueChange={(v) => setPrefs({ ...prefs, [k]: v })} trackColor={{ true: C.blue, false: C.line2 }} thumbColor={C.paper} />
          </View>
        ))}
        <Pressable onPress={() => Linking.openURL(IG_URL)} style={st.ig}><Ionicons name="logo-instagram" size={18} color={C.paper} /><Text style={st.prefT}>@ravepartiescorp</Text></Pressable>
      </Section>
      <Text style={[st.small, { marginTop: 24, textAlign: 'center' }]}>Ejemplo · perfil y pasaporte de muestra</Text>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' },
  avatarT: { color: C.ink, fontWeight: '900', fontSize: 22 },
  name: { color: C.paper, fontWeight: '900', fontSize: 22, textTransform: 'uppercase' },
  handle: { color: C.muted, fontSize: 12 },
  qrCard: { marginTop: 18, alignItems: 'center', gap: 10, borderColor: 'rgba(22,139,255,0.5)' },
  qr: { padding: 14, backgroundColor: C.paper, borderRadius: 16 },
  member: { color: C.paper, fontFamily: MONO, fontSize: 14, letterSpacing: 2 },
  qrNote: { color: C.soft, fontSize: 13, textAlign: 'center' },
  big: { color: C.paper, fontWeight: '900', fontSize: 26 },
  bar: { height: 5, borderRadius: 3, backgroundColor: C.line2, overflow: 'hidden' },
  barIn: { height: 5, borderRadius: 3, backgroundColor: C.lime },
  small: { color: C.muted, fontSize: 12, lineHeight: 17 },
  stamps: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stamp: { width: '31.5%', aspectRatio: 1, borderRadius: 999, borderWidth: 2, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', padding: 8, backgroundColor: 'rgba(255,255,255,0.03)' },
  stampNext: { borderColor: C.line2 },
  stampYear: { fontWeight: '900', fontSize: 18 },
  stampParty: { color: C.soft, fontSize: 10, textAlign: 'center', marginTop: 2 },
  level: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: C.line, backgroundColor: C.panel },
  levelName: { color: C.paper, fontWeight: '900', width: 96, textTransform: 'uppercase', fontSize: 13 },
  levelPerks: { color: C.muted, fontSize: 11.5, flex: 1 },
  pref: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  prefT: { color: C.paper, fontWeight: '800', fontSize: 14 },
  ig: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: C.line2 },
})
