export interface LogoGlyph {
  width: number
  paths: string[]
}

export const logoGlyphs: Record<string, LogoGlyph> = {
  y: {
    width: 56,
    paths: [
      'M7 38 L26 92',
      'M47 38 L26 92 C22 112 15 126 2 134',
    ],
  },
  a: {
    width: 58,
    paths: [
      'M43 58 C37 44 23 38 13 46 C1 56 1 84 13 94 C25 102 39 96 43 82',
      'M43 38 V100',
    ],
  },
  u: {
    width: 58,
    paths: [
      'M8 38 V74 C8 92 18 102 30 102 C42 102 50 94 50 74 V38',
    ],
  },
  v: {
    width: 54,
    paths: [
      'M6 38 L27 99 L48 38',
    ],
  },
  e: {
    width: 58,
    paths: [
      'M10 66 H52',
      'M52 66 C52 46 42 36 30 36 C14 36 4 48 4 68 C4 88 16 102 32 102 C42 102 50 96 54 88',
    ],
  },
  r: {
    width: 48,
    paths: [
      'M9 38 V100',
      'M9 62 C15 44 27 36 43 38',
    ],
  },
  s: {
    width: 52,
    paths: [
      'M46 50 C40 38 26 34 16 40 C6 46 8 60 22 66 L30 70 C44 76 46 90 34 98 C22 104 8 98 2 86',
    ],
  },
}

export const WORDMARK_GAP = 7

export const wordmarkLetters = ['y', 'a', 'y', 'y', 'u', 'v', 'e', 'r', 's', 'e'] as const

export function layoutWordmark() {
  let x = 0
  return wordmarkLetters.map((char, index) => {
    const glyph = logoGlyphs[char]!
    const item = {
      char,
      index,
      x,
      width: glyph.width,
      paths: glyph.paths,
    }
    x += glyph.width + WORDMARK_GAP
    return item
  })
}

export const WORDMARK_WIDTH = wordmarkLetters.reduce((sum, char, index) => {
  return sum + logoGlyphs[char]!.width + (index < wordmarkLetters.length - 1 ? WORDMARK_GAP : 0)
}, 0)
