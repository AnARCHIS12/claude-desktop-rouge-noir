# Claude Desktop Rojo y Negro

<p align="center"><img src="../assets/logo.svg" alt="Logo" width="96"></p>

<p align="center">
  <img src="../assets/badge-status.svg" alt="estado"> <img src="../assets/badge-version.svg" alt="versión"> <img src="../assets/badge-license.svg" alt="licencia"> <img src="../assets/badge-compat.svg" alt="compatibilidad">
</p>

[Esperanto](../../README.md) · [Français](README.fr.md) · [English](README.en.md) · **Español**

Tema rojo y negro con símbolos libertarios para las sesiones de Claude Code en la aplicación de escritorio Claude Desktop.
Mod de Claude Code, sin relación con Anthropic, sin rastreo y sin peticiones externas.

## Inicio rápido

```bash
claude plugin marketplace add AnARCHIS12/claude-desktop-rouge-noir && claude plugin install rouge-noir@claude-desktop-rouge-noir --scope user
```

Después inicia una nueva sesión de Claude Code. En Claude Desktop, donde `/plugin` no funciona: haz clic en `+` junto al cuadro de mensaje, luego Plugins, Add marketplace con `AnARCHIS12/claude-desktop-rouge-noir` y Add plugin.

## Funciones

| Función | Descripción |
| --- | --- |
| Negros teñidos de rojo | Página, barra lateral y paneles en negro profundo con matiz rojo |
| Acento rojo | Selecciones, enlaces y resaltados (`#d42a2a`, `#be1e1e`); el verde queda reservado a los estados |
| Bordes rojos | Mensajes de la persona y filas de herramientas |
| Tema persistente | Se vuelve a aplicar al reconectar, con cada mensaje y al final de cada respuesta |
| Diagonal | Banda diagonal roja y negra arriba, gran diagonal roja a la izquierda |
| A circulada | A circulada de fondo, visible a través de los paneles |

## Compatibilidad

| Sistema | Estado |
| --- | --- |
| Claude Code 2.1.330 o posterior, en Claude Desktop 6.x (Linux, Fedora, COSMIC) | Probado y confirmado en pantalla |
| Windows, macOS | No probado |
| Conversaciones de claude.ai | No cubiertas: el mod viste las sesiones de Claude Code |

> La interfaz de programación de los mods está en acceso anticipado y puede cambiar entre versiones.

## Actualización y desinstalación

```bash
claude plugin update rouge-noir@claude-desktop-rouge-noir
```

```bash
claude plugin uninstall rouge-noir@claude-desktop-rouge-noir
```

## Por qué cambió el método

La versión 0.1.0 era una extensión CSS que Claude Desktop cargaba a través de la herramienta React DevTools. Desde Claude Desktop 6.28899.6 ese cargador ya no existe, así que la extensión dejó de funcionar. El nuevo método usa la interfaz de temas oficial de Claude Code (`$.theme.set`), que resiste mejor las actualizaciones. El estado anterior sigue disponible en la etiqueta `v0.1.0`.

## Cómo funciona

`hooks/register.tsx` calcula la paleta con `hooks/make-colors.js` y la envía con `$.theme.set` al inicio de cada sesión, y de nuevo al reconectar, con cada mensaje y al final de cada respuesta; también dibuja el fondo (diagonal y A circulada) en SVG vectorial. `hooks/make-colors.js` procede de las herramientas incluidas con Claude Code y sigue bajo su licencia.

## Estructura

```text
.claude-plugin/   plugin.json, marketplace.json
hooks/            register.tsx, make-colors.js, make-colors.d.ts
docs/             traducciones e imágenes
```

## Contribuir

Consulta [CONTRIBUTING.md](../../CONTRIBUTING.md).

## Licencia

MIT, consulta [LICENSE](../../LICENSE).
