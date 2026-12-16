import type { ReactNode } from 'react'
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native'

/** Colores de RPC (los mismos de la web). */
export const C = {
  ink: '#02040A',
  ink2: '#07101D',
  panel: '#0B1424',
  line: 'rgba(160,196,235,0.16)',
  line2: 'rgba(160,196,235,0.28)',
  paper: '#F7FBFF',
  muted: '#8EA3B8',
  soft: '#C2D2E2',
  blue: '#168BFF',
  lime: '#9DFF00',
  wa: '#25D366',
}
export const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, SFMono-Regular, Menlo, monospace' })

export function Label({ children, color = C.muted, style }: { children: ReactNode; color?: string; style?: StyleProp<TextStyle> }) {
  return <Text style={[s.label, { color }, style]}>{children}</Text>
}

export function Title({ children, accent, size = 34, style }: { children: ReactNode; accent?: ReactNode; size?: number; style?: StyleProp<TextStyle> }) {
  return (
    <Text style={[s.title, { fontSize: size, lineHeight: size * 0.95 }, style]}>
      {children}{accent ? <Text style={{ color: C.blue }}> {accent}</Text> : null}
    </Text>
  )
}

export function Btn({ children, onPress, color = C.blue, ghost = false, small = false, icon, style }: {
  children: ReactNode; onPress?: () => void; color?: string; ghost?: boolean; small?: boolean; icon?: ReactNode; style?: StyleProp<ViewStyle>
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, small && s.btnSmall, ghost ? { borderColor: color, borderWidth: 1.5 } : { backgroundColor: color }, pressed && { opacity: 0.75 }, style]}>
      {icon}
      <Text style={[s.btnText, small && { fontSize: 10.5 }, { color: ghost ? color : C.ink }]}>{children}</Text>
    </Pressable>
  )
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.card, style]}>{children}</View>
}

export function Section({ label, title, accent, children, style }: { label?: string; title?: string; accent?: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginTop: 28, gap: 12 }, style]}>
      {label ? <Label>{label}</Label> : null}
      {title ? <Title size={26} accent={accent}>{title}</Title> : null}
      {children}
    </View>
  )
}

const s = StyleSheet.create({
  label: { fontFamily: MONO, fontSize: 10.5, letterSpacing: 2, textTransform: 'uppercase', fontWeight: '600' },
  title: { color: C.paper, fontWeight: '900', textTransform: 'uppercase', letterSpacing: -0.8 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 4 },
  btnSmall: { paddingVertical: 9, paddingHorizontal: 12 },
  btnText: { fontFamily: MONO, fontWeight: '700', fontSize: 12, letterSpacing: 1.6, textTransform: 'uppercase' },
  card: { backgroundColor: C.panel, borderColor: C.line, borderWidth: 1, borderRadius: 18, padding: 16 },
})
