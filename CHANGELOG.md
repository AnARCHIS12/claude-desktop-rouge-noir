# Changelog

## 0.3.1

- eo: La temo ne plu malaperas: ĝi estas remetata kiam la programo realligiĝas al seanco, ĉe ĉiu mesaĝo kaj fine de ĉiu respondo. Titoloj konservas la koloron de la programo.
- fr : Le thème ne saute plus : il est reposé quand l'application se rattache à une session, à chaque message et à la fin de chaque réponse. Les titres gardent la couleur de l'application.
- en: The theme no longer drops: it is set again when the app reattaches to a session, on each message and at the end of each reply. Headings keep the app's own colour.
- es: El tema ya no desaparece: se vuelve a aplicar cuando la aplicación se reconecta a una sesión, con cada mensaje y al final de cada respuesta. Los títulos conservan el color de la aplicación.

## 0.3.0

- eo: Reverkita kiel mod de Claude Code (`$.theme.set`), kiu anstataŭas la CSS-ekstensiojn: ĝi denove funkcias post Claude Desktop 6.28899.6. Ruĝaj nigroj, ruĝa akcento, ruĝaj titoloj kaj randoj, diagonala strio kaj cirkla A en la fono. Instalado per `claude plugin`, por ĉiuj sesioj.
- fr : Réécrit en mod Claude Code (`$.theme.set`), qui remplace l'extension CSS : le thème refonctionne après Claude Desktop 6.28899.6. Noirs teintés de rouge, accent rouge, titres et liserés rouges, diagonale rouge et noire et A cerclé en fond. Installation par `claude plugin`, pour toutes les sessions.
- en: Rewritten as a Claude Code mod (`$.theme.set`) replacing the CSS extension: the theme works again after Claude Desktop 6.28899.6. Red-tinted blacks, red accent, red headings and borders, red and black diagonal and circled A in the background. Installed with `claude plugin`, for every session.
- es: Reescrito como mod de Claude Code (`$.theme.set`) que sustituye la extensión CSS: el tema vuelve a funcionar tras Claude Desktop 6.28899.6. Negros teñidos de rojo, acento rojo, títulos y bordes rojos, diagonal roja y negra y A circulada de fondo. Instalación con `claude plugin`, para todas las sesiones.
- Les scripts `scripts/install.sh` et `scripts/uninstall.sh` et le dossier `extension/` sont retirés : la méthode (extension React DevTools et `REACT_PROFILE=1`) ne charge plus rien depuis Claude Desktop 6.28899.6. Elle reste disponible dans l'étiquette `v0.1.0`.

## 0.1.0

- Première version : extension CSS rouge et noir pour Claude Desktop (variables `--cds-*`), liseré diagonal rouge et noir, A cerclé discret, sélection, curseur et barres de défilement rouges.
- Scripts `scripts/install.sh` et `scripts/uninstall.sh` pour Linux (lanceur utilisateur avec `REACT_PROFILE=1`).
