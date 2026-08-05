# Urbus — Sistema de Marca (resumen para agentes de IA)

Este archivo resume la identidad de marca de **Urbus** para que cualquier agente de IA pueda generar piezas coherentes (web, documentos, UI, textos, presentaciones) **sin necesidad de leer el PDF completo**. Si necesitas el detalle visual, consulta `Manual de Marca — Urbus.pdf` y los activos en `urbus_manual/assets/`.

---

## 1. Qué es Urbus

- **Producto:** plataforma de gestión de flotas y rastreo GPS para motocicletas y flotas vehiculares.
- **Idea central:** «Cada vehículo, visible. Cada ruta, bajo control.»
- **Personalidad:** preciso, confiable, en movimiento, moderno, técnico, claro.
- **Estética:** cartografía técnica y sistemas de navegación — geométrico, deliberado, plano. Nunca ilustrado a mano, nunca decorativo.
- **Digital-first:** la marca nace en pantalla (app, tablero web, notificaciones). El papel es la excepción.
- **Idioma de comunicación:** español. La nomenclatura técnica (geocerca, tracking) se mantiene en su forma estándar.

---

## 2. Logotipo

Archivo maestro original: `Urbus.png` (logo completo, azul sobre blanco, 6400×6400).

**Anatomía del emblema:** marco circular casi cerrado (cobertura continua) + línea de ruta ascendente (movimiento) + pin de ubicación (precisión). Trazo de grosor uniforme.

**Versiones aprobadas (solo estas tres):**
| Versión | Uso |
|---|---|
| Lockup vertical (emblema sobre wordmark) | Firma primaria: portadas, web, documentos, señalética |
| Emblema solo | Icono de app, favicon, avatar, marcadores de mapa |
| Wordmark solo | Cabeceras y franjas horizontales, solo si el emblema ya está en la pieza |

**Reglas duras:**
- Monocromo siempre: **Azul Urbus sobre fondo claro**, **blanco sobre fondo oscuro**. Nunca mezclar colores entre emblema y wordmark, nunca aplicar el Azul Señal al logo.
- **Prohibido:** deformar, rotar, recolorear, degradados, sombras, contornos, texturas, fondos ocupados o que compitan, marcos adicionales, re-espaciar o reconstruir el lockup.
- **Área de seguridad:** 1x en los cuatro lados (x = 22 % del ancho del emblema ≈ altura del pin). Co-branding: 2x de separación.
- **Tamaños mínimos:** emblema 32 px / 8 mm; lockup vertical 140 px / 24 mm; wordmark 96 px / 18 mm. A 16 px (favicon) se usa una versión simplificada específica, no se escala la original.
- **Proporciones del lockup:** separación emblema–wordmark = 0,5x; ancho del wordmark ≈ 2,6 × ancho del emblema.
- Siempre partir de archivos maestros (SVG/PNG/PDF-EPS), nunca extraer de capturas ni fotos.

---

## 3. Paleta de color

| Color | HEX | RGB | Rol |
|---|---|---|---|
| **Azul Urbus** | `#051450` | 5 · 20 · 80 | Color de marca: logo, titulares, superficies principales. CMYK 94/75/0/69 · PANTONE 282 C (aprox., verificar en guía física) |
| **Blanco** | `#FFFFFF` | — | Fondo base; negativo del logo |
| **Azul Señal** | `#2F6BFF` | 47 · 107 · 255 | Acento: botones, enlaces, rutas activas en mapa, indicadores en vivo |
| **Hielo** | `#F2F4F8` | 242 · 244 · 248 | Fondos secundarios, tarjetas, tablas |
| **Gris Niebla** | `#8A93A8` | 138 · 147 · 168 | Texto secundario, metadatos, estados inactivos |
| Verde En Ruta | `#12B76A` | — | Solo producto: vehículo activo, confirmaciones |
| Ámbar Alerta | `#F79009` | — | Solo producto: advertencias |
| Rojo Crítico | `#F04438` | — | Solo producto: alertas críticas, SOS |

**Proporción 60 · 30 · 10:** blanco domina (60 %), Azul Urbus estructura (30 %), Azul Señal señala (≤ 10 %).

**Contraste (WCAG 2.1, ratios calculados):**
- Blanco sobre Azul Urbus: **17,2 : 1 — AAA** (todo texto)
- Azul Urbus sobre blanco: **17,2 : 1 — AAA**
- Blanco sobre Azul Señal: **4,5 : 1 — AA** (texto normal)
- Gris Niebla sobre blanco: **3,1 : 1** — solo texto grande (≥ 18 pt o negrita ≥ 14 pt) o decorativo
- Colores funcionales (verde/ámbar/rojo): no cumplen AA como texto sobre blanco → usar en iconos, indicadores y trazos de mapa, siempre con etiqueta o símbolo.

---

## 4. Tipografía

El wordmark «URBUS» es **lettering propio**: no se compone con ninguna fuente.

| Familia | Pesos | Rol |
|---|---|---|
| **Manrope** (principal) | 800/700/600/500/400 | Titulares, UI, botones, cifras de tablero, presentaciones |
| **Inter** (soporte) | 600/500/400 | Textos largos de interfaz, tablas densas, mensajes de sistema |
| Fallback | — | `system-ui, -apple-system, Segoe UI, Roboto, Arial` |

Ambas son fuentes abiertas de Google Fonts.

**Jerarquía:**
- H1: Manrope 800 · 32–40 pt · tracking −1 %
- H2: Manrope 700 · 22–26 pt
- H3: Manrope 700 · 14–16 pt
- Cuerpo: Manrope/Inter 400 · 10–11 pt · interlineado 1,5–1,6
- Etiquetas UI: Manrope 600 · 8–9 pt · MAYÚSCULAS · tracking +8 a +14 %
- Datos: Manrope 800 con cifras tabulares (telemetría en vivo)

**Reglas:** alinear a la izquierda (centrado solo para logo/portadas); nunca justificar en interfaz; nunca condensar ni expandir fuentes.

---

## 5. Elementos gráficos

**Motivo de ruta (elemento propietario):** un trazo único de grosor uniforme que nace en un punto de origen y termina en un pin; deriva del emblema. Uso: divisores, cabeceras, fondos de transición.
- Un solo trazo por composición; asciende de izquierda a derecha; el pin cierra el trayecto (nunca al inicio).
- El trazo es azul o blanco; solo el pin final puede ser Azul Señal.

**Iconografía:** trazo abierto, grosor uniforme, esquinas redondeadas suaves; lienzo 24 px con trazo 2 px; sin rellenos salvo estados activos (Azul Señal). Debe poder convivir dentro del círculo del emblema.

**Fotografía:** escenas urbanas reales, motos y vehículos en circulación, hora azul o luz neutra; tratamiento en **duotono azul** (sombras Azul Urbus, luces blancas). Evitar bancos genéricos y vehículos de lujo fuera de contexto.

---

## 6. Tono de voz

Directo, sereno y preciso. Informa antes de alarmar; el dato concreto gana al adjetivo.

| Decimos | No decimos |
|---|---|
| «La unidad M-204 superó el límite a las 14:32 en Av. 68.» | «¡ALERTA! ¡¡Algo pasó con tu moto!!» |
| «El vehículo se detuvo fuera de la geocerca. Estamos verificando.» | «¡No entres en pánico!» |
| «Activa el corte de encendido desde el panel.» | «Aprovecha nuestra suite de funcionalidades avanzadas.» |
| «Tu flota, en línea: 47 de 48 unidades.» | «Somos líderes mundiales en soluciones IoT.» |

---

## 7. Aplicaciones de referencia

- **Icono de app:** emblema blanco solo, 52 % del lienzo, centrado, sobre Azul Urbus; esquinas ~22 %. Android: icono adaptativo (emblema frontal / azul trasero). Sin wordmark.
- **Modo oscuro:** el tablero opera de noche; lockup en blanco sobre Azul Urbus; el Azul Señal mantiene su valor exacto.
- **Papelería:** tensión cara azul / cara blanca aplicando la regla 60·30·10.

**Checklist antes de publicar cualquier pieza:**
1. Logo desde archivo maestro, azul o blanco, sin efectos.
2. Área de seguridad (1x) y tamaño mínimo respetados.
3. Paleta 60·30·10 y contrastes WCAG cumplidos.
4. Manrope/Inter con la jerarquía del sistema.
5. Mensaje directo, con datos concretos y tono sereno.

---

## 8. Inventario de activos (`urbus_manual/assets/`)

| Archivo | Contenido |
|---|---|
| `lockup_navy.png` / `lockup_white.png` | Lockup vertical completo (azul / blanco, fondo transparente) |
| `emblem_navy.png` / `emblem_white.png` | Emblema solo (azul / blanco, fondo transparente) |
| `wordmark_navy.png` / `wordmark_white.png` | Wordmark solo (azul / blanco, fondo transparente) |
| `mock_appicon.png` | Icono de app (emblema blanco sobre azul, esquinas redondeadas) |
| `mock_dark.png` | Pantalla de inicio en modo oscuro |
| `mock_card_front.png` / `mock_card_back.png` | Tarjetas personales |
| `motif_route.png` / `motif_route_light.png` | Motivo de línea de ruta (sobre azul / sobre hielo) |
| `diagram_clearspace.png`, `diagram_minsize.png`, `dont_1..6.png` | Diagramas del manual |

**Nota:** los PNG se derivaron del `Urbus.png` original. Para producción real (imprenta, app stores) conviene regenerar vectores SVG/EPS a partir del archivo fuente de diseño.
