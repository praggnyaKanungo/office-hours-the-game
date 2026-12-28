import type { StudentId } from '../game/students.ts'
import { PixelLayer, type Pixels } from './PixelArt.tsx'
import './StudentSprite.css'
import {
  CLOSED_EYES,
  FACE_PALETTE,
  FACES,
  type Face,
  STUDENT_ART,
  TALKING_MOUTH,
} from './studentArt.ts'

// The rows where the parts of the face start.
const EYES_ROW = 7
const MOUTH_ROW = 11

type StudentSpriteProps = {
  studentId: StudentId
  face: Face
  isTalking?: boolean
}

export function StudentSprite({
  studentId,
  face,
  isTalking = false,
}: StudentSpriteProps) {
  const { palette, pixels } = STUDENT_ART[studentId]
  const { eyes, mouth } = FACES[face]

  function facePart(part: Pixels, row: number, className: string) {
    return (
      <g transform={`translate(0 ${row})`}>
        <g className={className}>
          <PixelLayer pixels={part} palette={FACE_PALETTE} />
        </g>
      </g>
    )
  }

  return (
    <svg
      className={`student face-${face} ${isTalking ? 'is-talking' : ''}`}
      viewBox="0 0 20 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <PixelLayer pixels={pixels} palette={palette} />
      {facePart(eyes, EYES_ROW, 'eyes-open')}
      {facePart(CLOSED_EYES, EYES_ROW, 'eyes-closed')}
      {facePart(mouth, MOUTH_ROW, 'mouth')}
      {facePart(TALKING_MOUTH, MOUTH_ROW, 'mouth-talking')}
    </svg>
  )
}
