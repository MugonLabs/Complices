# Cómplices

Misterios para resolver en pareja. Cada jugador abre el caso en su móvil y ve pistas distintas: solo hablando descubren quién lo hizo. Un juego de Mugon Labs.

## Casos

| Caso | Lugar | Acceso |
|---|---|---|
| Sangre en la cava | Haro, La Rioja | Gratis |
| Último acto | Madrid | Temporada 1 |
| Nieve sobre el refugio | Valle de Benasque, Huesca | Temporada 1 |
| Medianoche en el Costa Verde | Tren nocturno, de Oviedo a Santander | Temporada 1 |

## Qué se publica y qué no

- `public/`: **lo único que se publica**. La web, el motor del juego, el caso gratis y la ficha de los demás.
- `privado/casos.js`: los casos de pago completos. El servidor solo los entrega con un código válido.
- `privado/codigos.js`: los códigos, uno por comprador. Para anular uno, borra su línea.
- `src/worker.js`: el servidor que comprueba los códigos.
- `wrangler.jsonc`: la configuración de Cloudflare.

**Este repositorio tiene que seguir siendo privado.** Si se hace público, cualquiera podrá leer los casos de pago y los códigos.

## Publicar

Cloudflare publica solo cada cambio que llega a `main`. Para probarlo en un ordenador: `npm install` y `npx wrangler dev`.

## Añadir un caso de pago

1. Copia uno de los objetos de `privado/casos.js`, cambia el `id` y el contenido, y elige una ilustración en `scene` (`cava`, `teatro`, `refugio` o `tren`).
2. Añade su ficha al final de `public/casos.js`.

Quien ya tenga un código recibe el caso nuevo al abrir la web.

## Pendiente antes de vender

- Cobro, con entrega automática del código.
- Textos legales.
- Cuarto caso de la Temporada 1.
- Sincronizar las rondas entre los dos móviles.
