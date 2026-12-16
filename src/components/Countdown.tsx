import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { C, Label, MONO } from './ui'

export function useCountdown(iso: string) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const ms = Math.max(0, +new Date(iso) - now)
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1000) % 60, done: ms === 0 }
}
const pad = (n: number) => String(n).padStart(2, '0')

/** Cuenta regresiva de una fecha. `compact`: una línea para las listas. */
export function Countdown({ to, compact = false, accent = C.paper }: { to: string; compact?: boolean; accent?: string }) {
  const c = useCountdown(to)
  if (c.done) return <Label color={C.lime}>● Hoy</Label>
  if (compact) return <Text style={[st.compact, { color: accent }]}>Faltan {c.d}d {pad(c.h)}:{pad(c.m)}:{pad(c.s)}</Text>
  return (
    <View style={st.row}>
      {([['días', c.d], ['hs', c.h], ['min', c.m], ['seg', c.s]] as const).map(([k, v]) => (
        <View key={k} style={st.box}><Text style={[st.n, { color: accent }]}>{pad(v)}</Text><Label style={{ fontSize: 9 }}>{k}</Label></View>
      ))}
    </View>
  )
}

const st = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  box: { width: 54, paddingVertical: 8, alignItems: 'center', borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: C.line },
  n: { fontWeight: '900', fontSize: 20, fontVariant: ['tabular-nums'] },
  compact: { fontFamily: MONO, fontSize: 11, fontVariant: ['tabular-nums'] },
})
