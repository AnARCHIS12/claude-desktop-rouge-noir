import { expect, test } from 'claude-code/testing'

test('le theme est repose au demarrage, au rattachement et a chaque tour', async ($, on) => {
  let sets = 0
  on('theme.set', () => {
    sets += 1

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.attach', (_, e) => ({ clientId: e.clientId }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('turn.complete', () => ({ text: '' }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.session.attach({ surface: 'desktop', clientId: 'desktop:default' })
  await $.prompt.submit({ text: 'bonjour' })
  await $.turn.complete({ answer: '' } as never)

  expect(sets).toBe(4)
})
