# AGENTS.md — Urbus-Web

## Qué es este repositorio

Fork de [traccar-web](https://github.com/traccar/traccar-web) (React + Vite + MUI) rebrandeado como **Urbus**, plataforma de gestión de flotas y rastreo GPS. Es la aplicación web principal del producto.

## Remotos y estrategia de ramas

- `origin` → https://github.com/Urbus-Master/Urbus-Web.git (repo propio)
- `upstream` → https://github.com/traccar/traccar-web.git (proyecto original)

Flujo de mantenimiento:

1. `master` sigue a upstream: `git fetch upstream && git merge upstream/master` (estando en `master`).
2. `urbus-branding` contiene el rebranding de Urbus. Tras actualizar `master`, se propaga con `git checkout urbus-branding && git merge master`.
3. Todo el trabajo de producto/branding se hace sobre `urbus-branding` (o ramas hijas de ella), nunca directamente sobre `master`.

**Regla de oro:** los diffs contra upstream deben ser mínimos. No renombrar identificadores internos, claves de traducción, nombres de paquete ni rutas de build — solo lo visible para el usuario. Cada renombre innecesario es un conflicto de merge futuro.

## Marca Urbus (resumen)

Manual completo: `branding/manual.md` y `branding/Manual de Marca — Urbus.pdf` (incluidos en este repo).

- Nombre: **Urbus**. Idioma de comunicación: español.
- Azul Urbus (primario) `#051450` · Azul Señal (acento: botones, enlaces, rutas activas) `#2F6BFF` · Hielo (fondos secundarios) `#F2F4F8` · Gris Niebla (texto secundario) `#8A93A8`.
- Funcionales (solo producto): éxito `#12B76A`, advertencia `#F79009`, crítico `#F04438`.
- Tipografía: Manrope (titulares/UI), Inter (texto largo), fallback system-ui.
- Logo: monocromo siempre (azul sobre claro, blanco sobre oscuro). Nunca degradados, sombras ni recoloreos.

Activos generados (PNG/SVG derivados del maestro): `branding/assets/` — lockup, emblema y wordmark en azul y blanco, `app_icon_1024.png`, favicons 16–512.

## Qué ya está rebrandeado (rama `urbus-branding`)

- `src/resources/images/logo.svg` — logo Urbus con `fill="currentColor"` (el componente `LogoImage` lo tiñe según tema) y contraformas por `fill-rule="evenodd"`. Regenerar desde `branding/Urbus.svg` si hace falta.
- `public/logo.svg`, `favicon.ico`, `apple-touch-icon-180x180.png`, `pwa-*.png`, `maskable-icon-512x512.png` — desde `branding/assets/`.
- `src/common/theme/palette.js` — paleta Urbus completa. Los atributos `colorPrimary`/`colorSecondary` que envía el servidor siguen teniendo prioridad (el backend ya envía `#051450` por defecto).
- `src/common/theme/index.js` — stack tipográfico Manrope/Inter; `index.html` carga Google Fonts.
- `src/login/ChangeServerPage.jsx` — eliminadas las URLs de demo `*.traccar.org` del selector de servidor.
- `simple/index.html` — `<title>Urbus</title>` (mini-app independiente).
- `src/resources/l10n/ru.json` — único locale con "Traccar" en un valor visible.

## Qué NO cambiar (mergeabilidad)

- `${title}` / `${description}` / `${colorPrimary}` en `index.html` y `vite.config.js`: los sustituye el backend en runtime (ver `OverrideTextFilter.java` en el repo `Urbus`).
- `package.json` `"name": "traccar"`, claves i18n como `notificatorTraccar`, metadatos `traccar:title` de maplibre, `PRODID:-//Traccar//…` del iCal, URL de glyphs `cdn.traccar.com` (infra de fuentes de mapa).
- `README.md` — sigue siendo el de Traccar (candidato a reescritura si se decide).

## Build y verificación

```bash
npm install
npm run build      # vite + PWA; verificado OK tras el rebranding
npm run lint       # ojo: el checkout en Windows produce errores prettier preexistentes por CRLF
```

Pendiente de verificar: dev server y revisión visual de la UI montada (el rebranding se validó por build y renderizado aislado del SVG, no en navegador).

## Estado git

Cambios de branding **commiteados y pusheados** a `origin/urbus-branding` (commit `94776ee` — "Apply Urbus branding"). Pendiente: revisión y decisión sobre mergear a `mvp-dispositivos-en-movimiento` o mantener como rama independiente.
