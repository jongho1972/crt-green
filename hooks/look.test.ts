import { expect, test } from 'claude-code/testing'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

test('sets the whole look at session start', async ($, on) => {
  const sets: any[] = []
  on('theme.set', ($, e) => {
    sets.push(e)
    return { value: { isDrawn: true } } as any
  })
  on('session.start', () => ({ cwd: '/' }) as any)
  await $.session.start(START)
  expect(sets.length).toBe(1)
  expect(sets[0].style.Text.fontFamily[0]).toBe('mono')
  expect(sets[0].backdrop.vector.repeat).toBe(true)
  expect(sets[0].overrideColorScheme).toBe('dark')
})
