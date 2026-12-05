# Claude Desktop Rouge et Noir

<p align="center"><img src="../assets/logo.svg" alt="Logo" width="96"></p>

<p align="center">
  <img src="../assets/badge-status.svg" alt="statut"> <img src="../assets/badge-version.svg" alt="version"> <img src="../assets/badge-license.svg" alt="licence"> <img src="../assets/badge-compat.svg" alt="compatibilité">
</p>

[Esperanto](../../README.md) · **Français** · [English](README.en.md) · [Español](README.es.md)

Thème rouge et noir aux symboles libertaires pour les sessions Claude Code de l'application de bureau Claude Desktop.
Mod Claude Code, non affilié à Anthropic, sans pistage, sans requête externe.

## Démarrage rapide

```bash
claude plugin marketplace add AnARCHIS12/claude-desktop-rouge-noir && claude plugin install rouge-noir@claude-desktop-rouge-noir --scope user
```

Démarrez ensuite une nouvelle session Claude Code. Dans Claude Desktop, où `/plugin` ne fonctionne pas : cliquez sur `+` à côté de la zone de saisie, puis Plugins, Add marketplace avec `AnARCHIS12/claude-desktop-rouge-noir`, puis Add plugin.

## Fonctions

| Fonction | Description |
| --- | --- |
| Noirs teintés de rouge | Page, barre latérale et panneaux en noir profond à nuance rouge |
| Accent rouge | Sélections, liens et mises en avant (`#d42a2a`, `#be1e1e`) ; le vert reste réservé aux états |
| Liserés rouges | Messages de la personne et lignes d'outils |
| Thème tenace | Reposé au rattachement, à chaque message et à la fin de chaque réponse |
| Diagonale | Frise diagonale rouge et noire en haut, grande diagonale rouge à gauche |
| A cerclé | A cerclé en fond, visible à travers les panneaux |

## Compatibilité

| Système | État |
| --- | --- |
| Claude Code 2.1.330 ou plus récent, dans Claude Desktop 6.x (Linux, Fedora, COSMIC) | Testé et confirmé à l'écran |
| Windows, macOS | Non testé |
| Conversations claude.ai | Non couvertes : le mod habille les sessions Claude Code |

> L'interface de programmation des mods est en accès anticipé et peut changer d'une version à l'autre.

## Mise à jour et désinstallation

```bash
claude plugin update rouge-noir@claude-desktop-rouge-noir
```

```bash
claude plugin uninstall rouge-noir@claude-desktop-rouge-noir
```

## Pourquoi la méthode a changé

La version 0.1.0 était une extension CSS que Claude Desktop chargeait par l'intermédiaire de l'outil React DevTools. Depuis Claude Desktop 6.28899.6, ce chargeur n'existe plus : l'extension ne fonctionne donc plus. La nouvelle méthode utilise l'interface de thème officielle de Claude Code (`$.theme.set`), qui résiste mieux aux mises à jour. L'ancien état reste disponible dans l'étiquette `v0.1.0`.

## Fonctionnement

`hooks/register.tsx` calcule la palette avec `hooks/make-colors.js` et l'envoie par `$.theme.set` au début de chaque session, puis le repose au rattachement, à chaque message et à la fin de chaque réponse ; il dessine aussi le fond (diagonale et A cerclé) en SVG vectoriel. `hooks/make-colors.js` vient des outils fournis avec Claude Code et reste sous leur licence.

## Structure

```text
.claude-plugin/   plugin.json, marketplace.json
hooks/            register.tsx, make-colors.js, make-colors.d.ts
docs/             traductions et images
```

## Contribuer

Voir [CONTRIBUTING.md](../../CONTRIBUTING.md).

## Licence

MIT, voir [LICENSE](../../LICENSE).
