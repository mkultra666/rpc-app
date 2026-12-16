import { useState } from 'react'
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { NOTIFS, NOTIF_KINDS, ago, type Notif, type NotifKind } from '@/data/rpc'
import { inbox, unreadCount, useUnread } from '@/data/inbox'
import { C, Label, MONO, Title } from '@/components/ui'

type Icon = keyof typeof Ionicons.glyphMap
const KIND: Record<NotifKind, { icon: Icon; color: string; label: string }> = {
  instagram: { icon: 'logo-instagram', color: '#E1306C', label: 'Instagram' },
  fecha: { icon: 'calendar', color: C.blue, label: 'Fecha nueva' },
  tanda: { icon: 'ticket', color: '#FF5A1A', label: 'Tanda' },
  preventa: { icon: 'flash', color: '#FFBF00', label: 'Preventa' },
  vivo: { icon: 'pulse', color: C.lime, label: 'En vivo' },
  regalo: { icon: 'gift', color: C.lime, label: 'Regalo' },
}

/** Central de notificaciones: todo lo que manda RPC, en un solo lugar. */
export default function Notificaciones() {
  const top = useSafeAreaInsets().top
  const read = useUnread()
  const [kind, setKind] = useState<NotifKind | 'todas'>('todas')
  const list = NOTIFS.filter((n) => kind === 'todas' || n.kind === kind || (kind === 'tanda' && n.kind === 'preventa') || (kind === 'vivo' && n.kind === 'regalo'))
  const unread = unreadCount(read)

  const open = (n: Notif) => {
    inbox.markRead(n.id)
    if (n.eventId) router.push(`/evento/${n.eventId}`)
    else if (n.url) Linking.openURL(n.url)
  }

  return (
    <ScrollView style={{ backgroundColor: C.ink }} contentContainerStyle={{ paddingTop: top + 8, paddingHorizontal: 16, paddingBottom: 40 }} stickyHeaderIndices={[1]}>
      <View style={st.head}>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={st.back} accessibilityLabel="Volver"><Ionicons name="chevron-back" size={22} color={C.paper} /></Pressable>
        <View style={{ flex: 1 }}>
          <Label color={C.lime}>{unread ? `${unread} sin leer` : 'Al día'}</Label>
          <Title size={28} accent="RPC">Avisos</Title>
        </View>
        {unread ? <Pressable onPress={inbox.markAll}><Label color={C.blue}>Marcar leídas</Label></Pressable> : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={st.filters} contentContainerStyle={{ gap: 8, paddingVertical: 10 }}>
        {NOTIF_KINDS.map((k) => (
          <Pressable key={k.id} onPress={() => setKind(k.id)} style={[st.chip, kind === k.id && st.chipOn]}>
            <Text style={[st.chipT, kind === k.id && { color: C.ink }]}>{k.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={{ gap: 8 }}>
        {list.map((n) => {
          const k = KIND[n.kind]
          const isNew = !inbox.isRead(n.id)
          return (
            <Pressable key={n.id} onPress={() => open(n)} style={[st.item, isNew && st.itemNew]}>
              <View style={[st.icon, { backgroundColor: k.color + '22', borderColor: k.color + '66' }]}><Ionicons name={k.icon} size={18} color={k.color} /></View>
              <View style={{ flex: 1, gap: 3 }}>
                <View style={st.row}><Label color={k.color} style={{ fontSize: 9 }}>{k.label}</Label><Text style={st.when}>{ago(n.minutesAgo)}</Text></View>
                <Text style={st.title}>{n.title}</Text>
                <Text style={st.body}>{n.body}</Text>
              </View>
              {isNew ? <View style={st.dot} /> : null}
            </Pressable>
          )
        })}
      </View>

      <View style={st.how}>
        <Ionicons name="notifications" size={16} color={C.lime} />
        <Text style={st.howT}>Te llega al celu apenas pasa: cada post en Instagram, cada fecha nueva y cada tanda que abre. Elegí qué recibir en Vos → Avisos.</Text>
      </View>
    </ScrollView>
  )
}

const st = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  filters: { backgroundColor: C.ink, marginHorizontal: -16, paddingHorizontal: 16 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: C.line2 },
  chipOn: { backgroundColor: C.paper, borderColor: C.paper },
  chipT: { color: C.muted, fontFamily: MONO, fontSize: 11 },
  item: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: 16, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  itemNew: { borderColor: 'rgba(22,139,255,0.55)', backgroundColor: 'rgba(22,139,255,0.08)' },
  icon: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  when: { color: C.muted, fontSize: 11 },
  title: { color: C.paper, fontWeight: '900', fontSize: 14.5 },
  body: { color: C.soft, fontSize: 13, lineHeight: 18 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: C.blue, marginTop: 4 },
  how: { marginTop: 20, flexDirection: 'row', gap: 10, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(157,255,0,0.4)', backgroundColor: 'rgba(157,255,0,0.06)' },
  howT: { color: C.soft, flex: 1, fontSize: 12.5, lineHeight: 18 },
})
