import './BackgroundPicker.css'
import { BACKGROUNDS, type Background } from './useBackground.ts'

type BackgroundPickerProps = {
  value: Background
  onChange: (background: Background) => void
}

export function BackgroundPicker({ value, onChange }: BackgroundPickerProps) {
  return (
    <fieldset className="background-picker">
      <legend>Background</legend>
      {BACKGROUNDS.map((background) => (
        <input
          key={background}
          type="radio"
          name="background"
          className={`swatch-${background}`}
          aria-label={background}
          title={background}
          checked={background === value}
          onChange={() => onChange(background)}
        />
      ))}
    </fieldset>
  )
}
