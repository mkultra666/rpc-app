/**
 * DATOS DE LA APP (ejemplo).
 * Las fechas, precios y RRPP son los reales de la web (src/data/realEvents.ts del sitio).
 * El perfil, el pasaporte y lo "en vivo" son de ejemplo.
 *
 * TODO PRODUCCIÓN:
 *  - Fechas, precios y RRPP: de la misma base que la web (Supabase), así se cargan una sola vez.
 *  - Perfil y QR: cuenta propia (link mágico por mail o código por WhatsApp).
 *  - Sellos del pasaporte de fiestas pasadas: importados de la base de compras de Passline,
 *    cruzando cada compra con la persona por DNI o mail.
 */
/** Imagen local (require). */
type Img = number

export const IG_URL = 'https://www.instagram.com/ravepartiescorp/'
export const SC_PROFILE = 'https://soundcloud.com/javier-bussola'
export const SC_USER_API = 'https://api.soundcloud.com/users/21641858'

export interface Ticket { id: string; name: string; price: number; desc?: string; extra?: boolean }
export interface RpcEvent {
  id: string
  name: string
  sub: string
  party: string
  accent: string
  startsAt: string
  dateLabel: string
  hours: string
  venue: string
  address: string
  flyer: Img
  cover: Img
  logo?: Img
  ticketsUrl: string
  vendor: string
  tickets: Ticket[]
}

export const EVENTS: RpcEvent[] = [
  {
    id: 'happy-new-year-2027-javier-bussola',
    name: 'Javier Bússola',
    sub: 'Happy New Year · Himnos del Psytrance',
    party: 'Psychedelic Temple',
    accent: '#FF5A1A',
    startsAt: '2026-12-31T23:59:00-03:00',
    dateLabel: '31 DIC',
    hours: 'Después del brindis · open 01:30',
    venue: 'Groove',
    address: 'Av. Santa Fe 4389 · CABA',
    flyer: require('../../assets/rpc/ny-flyer.jpg'),
    cover: require('../../assets/rpc/ny-fondo.webp'),
    logo: require('../../assets/rpc/ny-javi-logo.png'),
    ticketsUrl: 'https://www.passline.com/eventos/happy-new-year-2027-javier-bussola-open-to-close-groove',
    vendor: 'Passline',
    tickets: [
      { id: 'gral-1', name: 'General · 1ª tanda', price: 20000 },
      { id: 'aa-1', name: 'All Access · 1ª tanda', price: 30000, desc: 'Todas las áreas' },
      { id: 'boiler', name: 'Stage (Boiler) · 1ª tanda', price: 50000, desc: 'Al lado de la cabina' },
      { id: 'gral-4x3', name: 'General 4×3', price: 60000, desc: 'Entran 4, pagan 3' },
      { id: 'aa-4x3', name: 'All Access 4×3', price: 90000, desc: 'Entran 4, pagan 3' },
      { id: 'boiler-4x3', name: 'Stage (Boiler) 4×3', price: 150000, desc: 'Entran 4, pagan 3' },
    ],
  },
  {
    id: 'get-out-of-the-city-2027',
    name: 'Get Out of the City',
    sub: 'International Edition · Blazy 🇧🇷',
    party: 'Get Out of the City',
    accent: '#FFBF00',
    startsAt: '2027-02-20T14:00:00-03:00',
    dateLabel: '20 & 21 FEB',
    hours: '14:00 → 08:00',
    venue: 'Estancia Shibumi',
    address: 'Ruta 6 km 74 · San Vicente',
    flyer: require('../../assets/rpc/go-flyer.webp'),
    cover: require('../../assets/rpc/go-landscape.webp'),
    logo: require('../../assets/rpc/go-logo.png'),
    ticketsUrl: 'https://centralticket.net/event/getoutofthecityfestival',
    vendor: 'CentralTicket',
    tickets: [
      { id: 'pre-gral', name: 'Preventa · Entrada general', price: 60000 },
      { id: 'pre-tr-13', name: 'General + traslado 13 h', price: 90000, desc: 'Ida y vuelta' },
      { id: 'pre-tr-16', name: 'General + traslado 16 h', price: 90000, desc: 'Ida y vuelta' },
      { id: 'pre-tr-20', name: 'General + traslado 20 h', price: 90000, desc: 'Ida y vuelta' },
      { id: 'pre-tr-lp', name: 'General + traslado La Plata', price: 90000, desc: 'Ida y vuelta' },
      { id: 'parking', name: 'Estacionamiento', price: 20000, desc: 'Por auto', extra: true },
    ],
  },
]
export const eventById = (id?: string) => EVENTS.find((e) => e.id === id)

/** RRPP oficiales (los mismos de la web). Comprando con ellos no hay service charge. */
export const RRPP = [
  { name: 'Dey', phone: '11 2673-5220' },
  { name: 'Flor', phone: '11 3799-3567' },
  { name: 'Caro', phone: '11 2263-1269' },
  { name: 'Mica Godoy', phone: '11 6647-4073' },
  { name: 'Max', phone: '11 4448-9969' },
  { name: 'Agustina', phone: '11 7015-8239' },
  { name: 'Sabrina', phone: '11 2508-2508' },
  { name: 'Daiu', phone: '11 3611-8660' },
]
export const rrppWhatsApp = (r: { name: string; phone: string }, e?: RpcEvent) =>
  `https://wa.me/549${r.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    e ? `¡Hola ${r.name.split(' ')[0]}! Vengo de la app de RPC y quiero entradas para ${e.name} (${e.dateLabel}, ${e.venue}).`
      : `¡Hola ${r.name.split(' ')[0]}! Vengo de la app de RPC y quiero entradas para un evento de RPC.`)}`

export const money = (n: number) => '$' + n.toLocaleString('es-AR')

// ---------------- perfil + pasaporte (ejemplo) ----------------

export const ME = {
  name: 'Martina Ríos',
  handle: '@martu.rave',
  since: 2008,
  dni: '38.104.552',
  /** id único de la persona: arma su QR de ingreso */
  memberId: 'RPC-7F3A-21C9',
}

/** Un sello por noche. Las pasadas vendrán de la base de Passline. */
export const STAMPS = [
  { party: 'Magic', year: 2008, color: '#FFB800' },
  { party: 'Psychedelic Temple', year: 2009, color: '#B46CFF' },
  { party: 'Psychedelic Temple', year: 2023, color: '#B46CFF' },
  { party: 'Magic', year: 2024, color: '#FFB800' },
  { party: 'Trance Resistance', year: 2025, color: '#FF3B4E' },
  { party: 'Magic', year: 2025, color: '#FFB800' },
  { party: 'Javier Bússola', year: 2025, color: '#F7FBFF' },
  { party: 'Psychedelic Temple', year: 2026, color: '#B46CFF' },
  { party: 'Trance Resistance', year: 2026, color: '#FF3B4E' },
]

export const LEVELS = [
  { name: 'Newcomer', min: 0, perks: ['Pasaporte digital'] },
  { name: 'Raver', min: 3, perks: ['Preventa 12 h antes'] },
  { name: 'Resistance', min: 8, perks: ['Preventa 24 h antes', 'Fila rápida en puerta'] },
  { name: 'Founder', min: 15, perks: ['+1 por año', 'Tu nombre en el muro de RPC'] },
] as const
export const levelFor = (n: number) => {
  const i = LEVELS.reduce((a, l, k) => (n >= l.min ? k : a), 0)
  return { cur: LEVELS[i], next: LEVELS[i + 1] }
}

// ---------------- en vivo (ejemplo de una noche) ----------------

export const LIVE = {
  venue: 'Groove',
  now: { dj: 'NAX', set: 'Closing set', from: '04:30', to: '07:00', progress: 0.16, photo: require('../../assets/rpc/nax.jpg') },
  next: { label: 'Cierre · luces arriba', at: '07:00' },
  inbox: [
    { id: 'boiler', emoji: '🔥', title: '¡Te regalamos el Boiler!', body: 'Acercate con 3 amigos a la entrada del Boiler y mostrá la app: los cuatro pasan gratis.', when: 'ahora', where: 'Entrada del Boiler' },
    { id: 'birra', emoji: '🍺', title: '¡Te ganaste una cerveza!', body: 'Saliste sorteado/a en plena pista.', when: 'hace 6 min', where: 'Puesto de merch' },
  ],
}

// ---------------- central de notificaciones (ejemplo) ----------------
// TODO PRODUCCIÓN: cada aviso se genera solo y sale por push (Expo Notifications):
//  - instagram: webhook de la Instagram Graph API (cuenta business) cuando se publica un post o reel.
//  - fecha / tanda / preventa: cuando el equipo carga o abre algo en la base (la misma de la web).
//  - vivo / regalo: lo dispara el equipo desde su app durante la noche.

export type NotifKind = 'instagram' | 'fecha' | 'tanda' | 'preventa' | 'vivo' | 'regalo'
export interface Notif { id: string; kind: NotifKind; title: string; body: string; minutesAgo: number; eventId?: string; url?: string }

export const NOTIF_KINDS: { id: NotifKind | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'fecha', label: 'Fechas' },
  { id: 'tanda', label: 'Tandas' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'vivo', label: 'En vivo' },
]

export const NOTIFS: Notif[] = [
  { id: 'n1', kind: 'tanda', title: 'Abrió la 1ª tanda de Año Nuevo', body: 'General $20.000 · All Access $30.000 · Boiler $50.000. Javier Bússola en Groove.', minutesAgo: 12, eventId: 'happy-new-year-2027-javier-bussola' },
  { id: 'n2', kind: 'instagram', title: 'Nuevo post en @ravepartiescorp', body: '¡Blazy, primer artista confirmado para Get Out of the City! 🇧🇷', minutesAgo: 95, url: IG_URL },
  { id: 'n3', kind: 'preventa', title: 'Preventa Get Out: por tiempo limitado', body: 'Entrada general $60.000. Con un RRPP te ahorrás el service charge.', minutesAgo: 180, eventId: 'get-out-of-the-city-2027' },
  { id: 'n4', kind: 'fecha', title: 'Nueva fecha: Get Out of the City', body: '20 & 21 de febrero · Estancia Shibumi · International Edition.', minutesAgo: 60 * 26, eventId: 'get-out-of-the-city-2027' },
  { id: 'n5', kind: 'tanda', title: 'Promo 4×3 en Año Nuevo', body: 'Entran 4, pagan 3: General, All Access y Boiler.', minutesAgo: 60 * 30, eventId: 'happy-new-year-2027-javier-bussola' },
  { id: 'n6', kind: 'fecha', title: 'Nueva fecha: Año Nuevo en Groove', body: 'Javier Bússola · Himnos del Psytrance · después del brindis.', minutesAgo: 60 * 48, eventId: 'happy-new-year-2027-javier-bussola' },
  { id: 'n7', kind: 'instagram', title: 'Nuevo reel en @ravepartiescorp', body: 'Así se vivió Get Out: el set completo de Vegas.', minutesAgo: 60 * 72, url: IG_URL },
  { id: 'n8', kind: 'vivo', title: 'En la cabina ahora: NAX', body: 'Arrancó el closing set en el main. Acercate.', minutesAgo: 60 * 24 * 5 },
  { id: 'n9', kind: 'regalo', title: '¡Te regalamos el Boiler!', body: 'Acercate con 3 amigos a la entrada del Boiler y mostrá la app.', minutesAgo: 60 * 24 * 5 + 20 },
]

export const ago = (m: number) => m < 60 ? `hace ${m} min` : m < 60 * 24 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} d`
