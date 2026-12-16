import { WebView } from 'react-native-webview'

/** Reproductor oficial de SoundCloud (celular): WebView. En web se usa ScPlayer.web.tsx (iframe). */
export function ScPlayer({ src }: { src: string }) {
  return <WebView source={{ uri: src }} style={{ height: 420, backgroundColor: 'transparent' }} allowsInlineMediaPlayback mediaPlaybackRequiresUserAction={false} />
}
