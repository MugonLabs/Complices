# Cómplices

Misterios para resolver en pareja. Cada jugador abre el caso en su móvil y ve pistas distintas: solo hablando descubren quién lo hizo.

## Casos

| Caso | Lugar | Acceso |
|---|---|---|
| Sangre en la cava | Haro, La Rioja | Gratis |
| Último acto | Madrid | Temporada 1 |
| Nieve sobre el refugio | Valle de Benasque, Huesca | Temporada 1 |
| Medianoche en el Costa Verde | Tren nocturno, de Oviedo a Santander | Temporada 1 |

## Archivos

- `index.html`: la web completa (portada, catálogo, precios, preguntas frecuentes) y el motor del juego.
- `casos.js`: los casos. Cada caso es un objeto con la historia, los sospechosos, las pistas de los detectives A y B por rondas, las preguntas de la acusación y la solución.

## Cómo probarla

Abre `index.html` en el navegador. No necesita instalar nada ni servidor.

## Añadir un caso nuevo

Copia uno de los objetos de `casos.js`, cambia el `id` y el contenido, y elige una ilustración existente en `scene` (`cava`, `teatro`, `refugio` o `tren`).

## Pendiente antes de vender

- Pago real (por ejemplo, Stripe) y comprobación del código de acceso en un servidor: ahora el código se comprueba en el navegador.
- Sincronizar las rondas entre los dos móviles.
