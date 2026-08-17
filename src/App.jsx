import { useEffect, useRef } from 'react'
import { playlist } from './data/playlist.js'
import { useYouTubePlayer } from './hooks/useYouTubePlayer.js'
import Turntable from './components/Turntable/Turntable.jsx'
import PlayerControls from './components/PlayerControls/PlayerControls.jsx'
import ProgressBar from './components/ProgressBar/ProgressBar.jsx'
import VolumeControl from './components/VolumeControl/VolumeControl.jsx'
import Playlist from './components/Playlist/Playlist.jsx'
import './App.css'

function App() {
  const playerContainerRef = useRef(null)

  const {
    currentTrack,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    error,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    selectTrack,
  } = useYouTubePlayer(playlist, playerContainerRef)

  useEffect(() => {
    function handleKeyDown(e) {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.code === 'Space') {
        e.preventDefault()
        togglePlay()
      } else if (e.code === 'ArrowRight') {
        next()
      } else if (e.code === 'ArrowLeft') {
        prev()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [togglePlay, next, prev])

  return (
    <main className="app" style={{ '--track-accent': currentTrack?.accentColor }}>
      <div className="app__ambient" aria-hidden="true" />

      <h1 className="app__eyebrow">Tocadiscos</h1>

      <div ref={playerContainerRef} className="app__yt-player" aria-hidden="true" />

      <Turntable track={currentTrack} isPlaying={isPlaying} onTogglePlay={togglePlay} />

      <div className="app__now-playing">
        <p className="app__now-playing-title">{currentTrack?.title}</p>
        <p className="app__now-playing-artist">{currentTrack?.artist}</p>
      </div>

      {error && (
        <p className="app__error" role="alert">
          {error}
        </p>
      )}

      <section className="app__controls">
        <PlayerControls
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onNext={next}
          onPrev={prev}
        />
        <ProgressBar currentTime={currentTime} duration={duration} onSeek={seek} />
        <VolumeControl volume={volume} onChange={setVolume} />
      </section>

      <section className="app__playlist">
        <h2 className="app__playlist-title">Lista de canciones</h2>
        <Playlist
          tracks={playlist}
          currentIndex={currentIndex}
          isPlaying={isPlaying}
          onSelect={selectTrack}
        />
      </section>
    </main>
  )
}

export default App
