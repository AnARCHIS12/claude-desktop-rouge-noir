# Claude Desktop Red and Black

<p align="center"><img src="../assets/logo.svg" alt="Logo" width="96"></p>

<p align="center">
  <img src="../assets/badge-status.svg" alt="status"> <img src="../assets/badge-version.svg" alt="version"> <img src="../assets/badge-license.svg" alt="license"> <img src="../assets/badge-compat.svg" alt="compatibility">
</p>

[Esperanto](../../README.md) · [Français](README.fr.md) · **English** · [Español](README.es.md)

A red and black theme with libertarian symbols for Claude Code sessions in the Claude Desktop app.
A Claude Code mod, not affiliated with Anthropic, with no tracking and no external requests.

## Quickstart

```bash
claude plugin marketplace add AnARCHIS12/claude-desktop-rouge-noir && claude plugin install rouge-noir@claude-desktop-rouge-noir --scope user
```

Then start a new Claude Code session. In Claude Desktop, where `/plugin` does not run: click `+` next to the prompt box, then Plugins, Add marketplace with `AnARCHIS12/claude-desktop-rouge-noir`, then Add plugin.

## Features

| Feature | Description |
| --- | --- |
| Red-tinted blacks | Page, sidebar and panels in deep black with a red tint |
| Red accent | Selections, links and highlights (`#d42a2a`, `#be1e1e`); green stays reserved for states |
| Red borders | The person's messages and tool rows |
| Lasting theme | Set again on reattach, on each message and at the end of each reply |
| Diagonal | Red and black diagonal band at the top, a large red diagonal on the left |
| Circled A | Circled A in the background, visible through the panels |

## Compatibility

| System | Status |
| --- | --- |
| Claude Code 2.1.330 or newer, in Claude Desktop 6.x (Linux, Fedora, COSMIC) | Tested and confirmed on screen |
| Windows, macOS | Not tested |
| claude.ai conversations | Not covered: the mod themes Claude Code sessions |

> The mod programming interface is in early access and may change between versions.

## Update and uninstall

```bash
claude plugin update rouge-noir@claude-desktop-rouge-noir
```

```bash
claude plugin uninstall rouge-noir@claude-desktop-rouge-noir
```

## Why the method changed

Version 0.1.0 was a CSS extension that Claude Desktop loaded through the React DevTools tool. Since Claude Desktop 6.28899.6 that loader no longer exists, so the extension stopped working. The new method uses Claude Code's official theme interface (`$.theme.set`), which survives updates better. The old state remains available in the `v0.1.0` tag.

## How it works

`hooks/register.tsx` computes the palette with `hooks/make-colors.js` and sends it with `$.theme.set` at the start of every session, and again on reattach, on each message and at the end of each reply; it also draws the background (diagonal and circled A) as vector SVG. `hooks/make-colors.js` comes from the tools shipped with Claude Code and stays under their license.

## Layout

```text
.claude-plugin/   plugin.json, marketplace.json
hooks/            register.tsx, make-colors.js, make-colors.d.ts
docs/             translations and images
```

## Contributing

See [CONTRIBUTING.md](../../CONTRIBUTING.md).

## License

MIT, see [LICENSE](../../LICENSE).
