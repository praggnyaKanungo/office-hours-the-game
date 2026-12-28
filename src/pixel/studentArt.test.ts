import { expect, it } from 'vitest'
import {
  CLOSED_EYES,
  FACE_PALETTE,
  FACES,
  STUDENT_ART,
  TALKING_MOUTH,
} from './studentArt.ts'
import type { Palette, Pixels } from './PixelArt.tsx'

function checkPicture(pixels: Pixels, palette: Palette) {
  for (const row of pixels) {
    expect(row).toHaveLength(20)
    for (const pixel of row.replaceAll('.', '')) {
      expect(palette).toHaveProperty(pixel)
    }
  }
}

it.each(Object.entries(STUDENT_ART))(
  "%s's picture is 20 by 28 pixels and uses only known colors",
  (_id, { palette, pixels }) => {
    expect(pixels).toHaveLength(28)
    checkPicture(pixels, palette)
  },
)

it('draws every face with only known colors', () => {
  const faceParts = Object.values(FACES).flatMap(({ eyes, mouth }) => [eyes, mouth])
  for (const part of [CLOSED_EYES, TALKING_MOUTH, ...faceParts]) {
    checkPicture(part, FACE_PALETTE)
  }
})
