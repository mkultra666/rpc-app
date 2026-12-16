/** Reproductor oficial de SoundCloud (web): iframe. */
export function ScPlayer({ src }: { src: string }) {
  return <iframe src={src} title="Radio RPC · SoundCloud de Javier Bússola" allow="autoplay; encrypted-media" style={{ width: '100%', height: 420, border: 0, borderRadius: 14 }} />
}
