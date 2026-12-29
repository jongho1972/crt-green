import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// 옛날 CRT 모니터: 거의 검정 바탕에 형광 초록 글자. 항상 다크로 그린다.
const { theme } = makeColors({
  label: 'CRT Green',
  only: 'dark',
  // contrast: 'more'는 넣지 않는다. 앱이 안내 문구를 text-secondary 색으로 덮어쓴다.
  roles: {
    accent: '#33ff33',
    danger: '#ff4d4d',
    success: '#5dff5d',
    warning: '#ffd23f',
    pro: '#a8f05a',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050805',
        'surface-1': '#081008',
        'surface-2': '#0b160b',
        'surface-3': '#0f1d0f',
        'text-primary': '#33ff33',
        'text-secondary': '#29cc29',
        'text-muted': '#7a857a',
      },
    },
  },
})

// 글꼴 규칙을 모르는 이전 버전 앱에서도 색과 주사선은 나오도록 나눠 둔다.
const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  // 4포인트마다 1포인트짜리 옅은 줄. 움직임 없음.
  backdrop: {
    vector: {
      viewBox: 4,
      size: [4, 4],
      repeat: true,
      paths: [
        { d: 'M0 0H4V4H0Z', color: '#050805' },
        { d: 'M0 3H4V4H0Z', color: '#0b150b' },
      ],
    },
  },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['mono'] },
    Heading: { fontFamily: ['mono'], fontWeight: 'bold' },
    UserMessage: {
      color: '#33ff33',
      backgroundColor: '#050805',
      borderWidth: 0,
      radius: 2,
    },
    ToolUse: { fontFamily: ['mono'] },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })
}
