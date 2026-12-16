# App de RPC (ejemplo)

Ejemplo funcional de la app de Rave Parties Corp para iPhone y Android.

**Verla online, dentro de un celular:** https://mkultra666.github.io/rpc-app/telefono/

## Verla

```bash
cd app-rpc
npm install            # la primera vez
npm run export:web     # arma la versión web en dist/
npm run preview        # abrí http://localhost:8090/rpc-app/telefono/
```

En `telefono/` la app se ve dentro de un iPhone. Para actualizar la versión online: `npm run deploy` (publica en la rama `gh-pages`). Para probarla en un celular de verdad, instalá **Expo Go**, corré `npx expo start` y escaneá el QR que aparece. El celular y la compu tienen que estar en la misma red.

## Qué tiene

| Pestaña | Qué hace |
|---|---|
| **Avisos** (campanita arriba) | La central de notificaciones: posts de Instagram, fechas nuevas, tandas y preventas, avisos en vivo y regalos. Tiene un contador de no leídos, filtros por tipo, y cada aviso te lleva a la fecha o al post. |
| **Fechas** | La próxima fecha en grande, con cuenta regresiva y precio desde. Abajo, las demás fechas, cada una con su cuenta regresiva. |
| **Fecha** (al tocar una) | Todas las entradas con su precio. Cada una tiene dos botones: comprar en la ticketera (Passline o CentralTicket) o con un RRPP. Abajo, los RRPP oficiales por WhatsApp y el Random RRPP. |
| **En vivo** | Quién está en la cabina y qué viene después. Avisa cuando cambia el DJ. Muestra las notis de la noche, como el regalo del Boiler con 3 amigos o una cerveza: **se retiran en el puesto mostrando la app, sin QR**. |
| **Radio** | Radio RPC: los sets de Javier Bússola en SoundCloud, en modo random. |
| **Vos** | Perfil, **QR de ingreso único por persona** (cambia cada 30 s y funciona sin señal), **pasaporte** (un sello por noche, niveles y beneficios) y qué avisos querés recibir. |

Las fechas, los precios y los RRPP son los reales. El perfil, el pasaporte y lo que pasa en vivo son de ejemplo.

## Cómo la haría en producción

**Tecnología**
- **Expo / React Native** con TypeScript: una sola base de código para iPhone y Android, en el mismo lenguaje que la web.
- **EAS** compila en la nube y publica en App Store y Google Play. También manda arreglos chicos sin pasar de nuevo por las tiendas.
- La navegación es **Expo Router**: cada archivo en `src/app/` es una pantalla.

**Datos (backend)**
- Una sola base, por ejemplo **Supabase**, compartida con la web. Cada fecha se carga una vez y aparece en la web y en la app.
- **Cuenta:** sin contraseña. Se entra con un link por mail o con un código por WhatsApp.
- **Pasaporte:**
  - Cada noche suma un sello al pasar el QR en la puerta.
  - **Los sellos de fiestas pasadas se importan de la base de compras de Passline**, cruzando cada compra con la persona por DNI o mail. Así, quien ya vino a RPC abre la app y encuentra su historia.
- **QR de ingreso:**
  - Es un código firmado que cambia cada 30 segundos, como los de los bancos, para que una captura no sirva.
  - La app de la puerta lo valida sin conexión.

**Avisos (lo más importante)**
- La central de notificaciones guarda todo lo que mandó RPC. Cada aviso además llega como push:
  - **Instagram:** cuando se publica un post o reel, Instagram avisa al sistema y sale el push solo. Necesita la cuenta business conectada a la Instagram Graph API.
  - **Fecha nueva, tanda o preventa:** sale solo cuando el equipo la carga o la abre en la base. Es la misma carga que publica la web.
  - **En vivo y regalos:** los dispara el equipo desde su app durante la noche.
- Notificaciones push con Expo Notifications (por debajo usa APNs de Apple y FCM de Google).
- Segmentadas por las preferencias de cada uno: fechas nuevas, preventas, en vivo y regalos.
- En plena fiesta, el equipo dispara desde su app avisos como "¡Te regalamos el Boiler!" o "En la cabina ahora: NAX".

**Entradas**
- **Primera etapa:** la app lleva a la ticketera (Passline o CentralTicket) o a un RRPP por WhatsApp, igual que la web.
- **Después:** venta propia dentro de la app, sin service charge y con preventas exclusivas. Eso necesita un medio de pago, por ejemplo Mercado Pago.

**Radio**
- **Hoy:** el reproductor oficial de SoundCloud.
- **Para que siga sonando con el celular bloqueado** hace falta un reproductor nativo, por ejemplo expo-audio con reproducción en segundo plano. Para eso hay que reproducir con la API de SoundCloud, que pide registrar la app, o subir los sets a un hosting propio.

## Etapas sugeridas

1. **Versión 1:** fechas, compra por ticketera o RRPP, avisos push, Radio, perfil, QR de ingreso y pasaporte (con la importación de Passline).
2. **Versión 2:** en vivo durante la noche (quién toca, regalos y sorteos que dispara el equipo) y app de la puerta.
3. **Versión 3:** venta propia sin service charge, preventas exclusivas y niveles con beneficios.

## Estructura

```
app-rpc/
  src/app/            pantallas (Expo Router)
    (tabs)/           Fechas · En vivo · Radio · Vos
    evento/[id].tsx   una fecha
  src/components/     UI, RRPP + Random, cuenta regresiva, reproductor de SoundCloud
  src/data/rpc.ts     fechas, precios, RRPP, perfil y pasaporte de ejemplo
  assets/rpc/         flyers, fotos y logos (los mismos de la web)
  preview/            la vista en un iPhone para la compu
```
