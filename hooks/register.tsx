import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Charte rouge et noir libertaire : noirs teintes de rouge, accents rouges
// (#be1e1e et #d42a2a), vert reserve aux voyants d'etat, aucun bleu.
const RED = '#be1e1e'
const RED_HI = '#d42a2a'

const { theme, problems } = makeColors({
  label: 'Rouge et noir',
  roles: {
    accent: RED_HI,
    danger: '#e0483f',
    success: '#10b981',
    warning: '#d97706',
    pro: '#9b6fcf',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d0809',
        'surface-1': '#140c0d',
        'surface-2': '#1c1113',
        'surface-3': '#241518',
        'text-primary': '#f6efef',
        'text-secondary': '#cdbfc1',
        'text-muted': '#a39295',
      },
    },
  },
  only: 'dark',
})

// Messages de la personne : fond rouge sombre, comme le theme d'origine.
const messageColors: Record<string, `#${string}`> = {
  'bg-user-message': '#2a1013',
  'text-user-message': '#f6efef',
}
const inputs = {
  ...(theme.inputs ?? {}),
  dark: { ...(theme.inputs?.dark ?? {}), ...messageColors },
}

const LOOK: ThemeSetArgs = {
  colors: { ...theme, inputs },
  overrideColorScheme: 'dark',
  // Le fond transparait faiblement a travers les panneaux : bande diagonale rouge
  // et noire en haut, grande diagonale rouge a gauche, A cercle en bas a droite.
  backdrop: {
    scene: 'diagonale',
    glass: { blur: 0, tint: '#0d0809', opacity: 0.7 },
  },
  style: {
    UserMessage: {
      backgroundColor: '#2a1013',
      borderColor: RED,
      borderWidth: 1,
      radius: 6,
    },
    ToolUse: { backgroundColor: '#1c1113', borderColor: '#6c1414', borderWidth: 1, radius: 6 },
  },
}

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <defs>
    <pattern id="band" width="40" height="14" patternUnits="userSpaceOnUse">
      <rect width="40" height="14" fill="#000000"/>
      <polygon points="0,0 20,0 0,14" fill="${RED}"/>
      <polygon points="20,0 40,0 20,14" fill="${RED}"/>
    </pattern>
    <linearGradient id="wedge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${RED}" stop-opacity="0.55"/>
      <stop offset="0.5" stop-color="${RED}" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="#0d0809"/>
  <polygon points="0,0 760,0 0,900" fill="url(#wedge)"/>
  <rect width="1600" height="14" fill="url(#band)"/>
  <!-- A anarchiste cercle, au centre pour rester visible sur toute fenetre -->
  <g transform="translate(800 560) scale(3.6)" opacity="0.9" fill="none" stroke="${RED_HI}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="0" cy="0" r="42"/>
    <path d="M-22 26 0 -26 22 26M-13 8h26"/>
  </g>
</svg>`

// Repose le theme sans jamais faire echouer l'evenement qui l'a declenche.
async function wear($: EngineInterface): Promise<void> {
  try {
    const set = await $.theme.set(LOOK)

    $.ui.status(set.isDrawn ? undefined : set.reason)
  } catch (error) {
    $.ui.log(`rouge-noir : theme non pose (${String(error)})`)
  }
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Diagonale rouge et noire" isInteractive />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await wear($)

    return next(e)
  })

  // Un seul theme tient a la fois et l'application peut le perdre (client qui
  // se rattache, session reprise) : on le repose a ces moments.
  on('session.attach', async ($, e, next) => {
    const result = await next(e)

    await wear($)

    return result
  })

  on('prompt.submit', async ($, e, next) => {
    await wear($)

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    await wear($)

    return next(e)
  })
}
