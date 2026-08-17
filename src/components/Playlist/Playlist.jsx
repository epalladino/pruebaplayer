import './Playlist.css'

export default function Playlist({ tracks, currentIndex, isPlaying, onSelect }) {
  return (
    <ul className="playlist">
      {tracks.map((track, index) => {
        const isCurrent = index === currentIndex
        return (
          <li key={track.id}>
            <button
              type="button"
              className="playlist__item"
              aria-current={isCurrent ? 'true' : undefined}
              onClick={() => onSelect(index)}
            >
              <span
                className="playlist__index"
                style={isCurrent ? { color: track.accentColor } : undefined}
                aria-hidden="true"
              >
                {isCurrent ? (
                  <span className={`playlist__eq ${isPlaying ? 'is-playing' : ''}`}>
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  String(index + 1).padStart(2, '0')
                )}
              </span>
              <span className="playlist__text">
                <span className="playlist__title">{track.title}</span>
                <span className="playlist__artist">{track.artist}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
