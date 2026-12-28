/** Rows of characters. Each character is one pixel, and "." is see-through. */
export type Pixels = string[]
export type Palette = Record<string, string>

/** Draws pixels as SVG squares, so they stay sharp at any size. */
export function PixelLayer({
  pixels,
  palette,
}: {
  pixels: Pixels
  palette: Palette
}) {
  return pixels.flatMap((row, y) =>
    // Each match is a run of one color, which becomes a single wide rectangle.
    [...row.matchAll(/([^.])\1*/g)].map((run) => (
      <rect
        key={`${run.index}-${y}`}
        x={run.index}
        y={y}
        width={run[0].length}
        height={1}
        fill={palette[run[1]]}
      />
    )),
  )
}
