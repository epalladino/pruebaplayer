import './PlayerControls.css'

export default function PlayerControls({ isPlaying, onTogglePlay, onNext, onPrev }) {
  return (
    <div className="player-controls">
      <button
        type="button"
        className="player-controls__btn"
        onClick={onPrev}
        aria-label="Canción anterior"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M6 6h2v12H6zM20 6L9 12l11 6z" fill="currentColor" />
        </svg>
      </button>

      <button
        type="button"
        className="player-controls__btn player-controls__btn--main"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M8 5v14l12-7z" fill="currentColor" />
          </svg>
        )}
      </button>

      <button
        type="button"
        className="player-controls__btn"
        onClick={onNext}
        aria-label="Canción siguiente"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M16 6h2v12h-2zM4 6l11 6-11 6z" fill="currentColor" />
        </svg>
      </button>
    </div>
  )
}
