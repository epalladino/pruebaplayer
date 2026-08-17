import { formatTime } from '../../utils/formatTime.js'
import './ProgressBar.css'

export default function ProgressBar({ currentTime, duration, onSeek }) {
  const progress = duration ? (Math.min(currentTime, duration) / duration) * 100 : 0

  return (
    <div className="progress-bar">
      <input
        type="range"
        className="progress-bar__input"
        min={0}
        max={duration || 0}
        step={0.1}
        value={Math.min(currentTime, duration || 0)}
        onChange={(e) => onSeek(Number(e.target.value))}
        style={{ '--progress': `${progress}%` }}
        aria-label="Progreso de la canción"
      />
      <div className="progress-bar__times">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  )
}
