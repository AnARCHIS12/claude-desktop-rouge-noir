# Claude Desktop Ruĝa kaj Nigra

<p align="center"><img src="docs/assets/logo.svg" alt="Logo" width="96"></p>

<p align="center">
  <img src="docs/assets/badge-status.svg" alt="status"> <img src="docs/assets/badge-version.svg" alt="version"> <img src="docs/assets/badge-license.svg" alt="license"> <img src="docs/assets/badge-compat.svg" alt="compat">
</p>

**Esperanto** · [Français](docs/i18n/README.fr.md) · [English](docs/i18n/README.en.md) · [Español](docs/i18n/README.es.md)

Ruĝa kaj nigra temo kun libertaj simboloj por la seancoj de Claude Code en la labortablo-programo Claude Desktop.
Mod de Claude Code, nelicenciita de Anthropic, sen spurado, sen eksteraj petoj.

## Rapida komenco

```bash
claude plugin marketplace add AnARCHIS12/claude-desktop-rouge-noir && claude plugin install rouge-noir@claude-desktop-rouge-noir --scope user
```

Poste komencu novan seancon de Claude Code. En Claude Desktop, kie `/plugin` ne funkcias: alklaku `+` apud la mesaĝa kampo, poste Plugins, Add marketplace kun `AnARCHIS12/claude-desktop-rouge-noir`, kaj Add plugin.

## Funkcioj

| Funkcio | Priskribo |
| --- | --- |
| Ruĝe tinktitaj nigroj | Paĝo, flanka strio kaj paneloj en profunda nigro kun ruĝa nuanco |
| Ruĝa akcento | Elektoj, ligiloj kaj elstaraĵoj (`#d42a2a`, `#be1e1e`); verdo restas rezervita al statoj |
| Ruĝaj bordoj | Mesaĝoj de la uzanto kaj ilo-linioj |
| Restanta temo | Remetata ĉe realligo, ĉe ĉiu mesaĝo kaj fine de ĉiu respondo |
| Diagonala strio | Ruĝa kaj nigra diagonalo supre, granda ruĝa diagonalo maldekstre |
| Cirkla A | Cirkla A en la fono, videbla tra la paneloj |

## Kongruo

| Sistemo | Stato |
| --- | --- |
| Claude Code 2.1.330 aŭ pli nova, en Claude Desktop 6.x (Linukso, Fedora, COSMIC) | Provita kaj konfirmita sur ekrano |
| Windows, macOS | Ne provita |
| Konversacioj de claude.ai | Ne kovritaj: la mod koloras la seancojn de Claude Code |

> La programara interfaco de la modoj estas en frua alirebleco kaj povas ŝanĝiĝi inter versioj.

## Ĝisdatigo kaj forigo

```bash
claude plugin update rouge-noir@claude-desktop-rouge-noir
```

```bash
claude plugin uninstall rouge-noir@claude-desktop-rouge-noir
```

## Kial la metodo ŝanĝiĝis

La versio 0.1.0 estis CSS-ekstensio, kiun Claude Desktop ŝargis per la ilo React DevTools. Ekde Claude Desktop 6.28899.6 tiu ŝargilo ne plu ekzistas, do la ekstensio ne plu funkcias. La nova metodo uzas la oficialan temo-interfacon de Claude Code (`$.theme.set`), kiu pluvivas la ĝisdatigojn pli bone. La malnova stato restas en la etikedo `v0.1.0`.

## Kiel ĝi funkcias

`hooks/register.tsx` kalkulas la paletron per `hooks/make-colors.js` kaj sendas ĝin per `$.theme.set` je la komenco de ĉiu seanco, kaj remetas ĝin ĉe realligo, ĉe ĉiu mesaĝo kaj fine de ĉiu respondo; ĝi ankaŭ desegnas la fonon (diagonalo kaj cirkla A) per vektora SVG. `hooks/make-colors.js` venas de la iloj liveritaj kun Claude Code kaj restas sub ties licenco.

## Strukturo

```text
.claude-plugin/   plugin.json, marketplace.json
hooks/            register.tsx, make-colors.js, make-colors.d.ts
docs/             tradukoj kaj bildoj
```

## Kontribui

Vidu [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenco

MIT, vidu [LICENSE](LICENSE).
