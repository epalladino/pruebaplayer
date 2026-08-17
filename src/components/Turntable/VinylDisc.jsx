import './VinylDisc.css'

export default function VinylDisc({ track, isPlaying }) {
  return (
    <div
      className={`vinyl-disc ${isPlaying ? 'is-playing' : ''}`}
      style={{ backgroundColor: track?.accentColor }}
    >
      <span className="vinyl-disc__ring" aria-hidden="true" />
      <span className="vinyl-disc__spindle" aria-hidden="true" />
    </div>
  )
}
