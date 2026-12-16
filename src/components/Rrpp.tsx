import { useEffect, useRef, useState } from 'react'
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { RRPP, rrppWhatsApp, type RpcEvent } from '@/data/rpc'
import { Btn, C, Label, MONO } from './ui'

/** RRPP oficiales por WhatsApp (sin service charge) + Random RRPP. */
export function RrppBlock({ event }: { event?: RpcEvent }) {
  const [shown, setShown] = useState<number | null>(null)
  const [rolling, setRolling] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const roll = () => {
    if (rolling) return
    const n = RRPP.length
    let final = Math.floor(Math.random() * n)
    if (final === shown) final = (final + 1 + Math.floor(Math.random() * (n - 1))) % n
    setRolling(true)
    let i = shown ?? 0, step = 0
    const steps = 14 + ((final - (i + 14)) % n + n) % n
    const tick = () => {
      i = (i + 1) % n; step++; setShown(i)
      if (step < steps) timer.current = setTimeout(tick, 40 + step * step * 0.6)
      else setRolling(false)
    }
    tick()
  }
  const r = shown === null ? null : RRPP[shown]

  return (
    <View style={{ gap: 10 }}>
      <View style={st.grid}>
        {RRPP.map((p, i) => (
          <Pressable key={p.name} onPress={() => Linking.openURL(rrppWhatsApp(p, event))} style={[st.cell, shown === i && st.picked]}>
            <Text style={st.name}>{p.name}</Text>
            <View style={st.row}><Ionicons name="logo-whatsapp" size={12} color={C.wa} /><Text style={st.phone}>{p.phone}</Text></View>
          </Pressable>
        ))}
      </View>
      <View style={st.random}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={st.q}>¿No sabés a quién comprarle?</Text>
          <Label>Tirate un random</Label>
        </View>
        <Text style={[st.result, !r && { color: 'rgba(255,255,255,0.2)' }, rolling && { color: C.paper }]}>{r ? r.name.split(' ')[0] : '???'}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Btn style={{ flex: 1 }} onPress={roll} icon={<Ionicons name="shuffle" size={15} color={C.ink} />}>{r && !rolling ? 'Otro' : 'Random RRPP'}</Btn>
        {r && !rolling ? <Btn style={{ flex: 1 }} color={C.wa} onPress={() => Linking.openURL(rrppWhatsApp(r, event))} icon={<Ionicons name="logo-whatsapp" size={15} color={C.ink} />}>Escribile</Btn> : null}
      </View>
    </View>
  )
}

const st = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { width: '48.5%', backgroundColor: C.panel, borderColor: C.line, borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 },
  picked: { borderColor: C.blue, backgroundColor: 'rgba(22,139,255,0.12)' },
  name: { color: C.paper, fontWeight: '900', fontSize: 15, textTransform: 'uppercase' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  phone: { color: C.soft, fontFamily: MONO, fontSize: 11 },
  random: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(22,139,255,0.6)', borderRadius: 14, padding: 14, backgroundColor: 'rgba(22,139,255,0.06)' },
  q: { color: C.paper, fontWeight: '900', fontSize: 14, textTransform: 'uppercase' },
  result: { color: C.blue, fontWeight: '900', fontSize: 26, textTransform: 'uppercase' },
})
