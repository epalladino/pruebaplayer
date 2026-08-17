import './VolumeControl.css'

export default function VolumeControl({ volume, onChange }) {
  return (
    <div className="volume-control">
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
        <path
          d="M4 9v6h4l5 5V4L8 9H4zM16.5 12c0-1.77-1-3.29-2.5-4.03v8.06c1.5-.74 2.5-2.26 2.5-4.03z"
          fill="currentColor"
        />
      </svg>
      <input
        type="range"
        className="volume-control__input"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--progress': `${volume * 100}%` }}
        aria-label="Volumen"
      />
    </div>
  )
}
