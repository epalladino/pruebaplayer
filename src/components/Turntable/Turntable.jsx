import VinylDisc from './VinylDisc.jsx'
import './Turntable.css'

export default function Turntable({ track, isPlaying, onTogglePlay }) {
  return (
    <div className="turntable">
      <VinylDisc track={track} isPlaying={isPlaying} />

      <button
        type="button"
        className="turntable__play-btn"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pausar reproducción' : 'Iniciar reproducción'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M8 5v14l12-7z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  )
}
