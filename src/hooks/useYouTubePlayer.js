import { useCallback, useEffect, useRef, useState } from 'react'
import { extractYoutubeId } from '../utils/youtube.js'

let apiLoadingPromise = null

function loadYoutubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  if (apiLoadingPromise) return apiLoadingPromise

  apiLoadingPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.()
      resolve(window.YT)
    }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(script)
    }
  })
  return apiLoadingPromise
}

export function useYouTubePlayer(tracks, containerRef) {
  const playerRef = useRef(null)
  const pollRef = useRef(null)
  const shouldAutoplayRef = useRef(false)
  const currentTrackRef = useRef(tracks[0])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.8)
  const [error, setError] = useState(null)
  const [isReady, setIsReady] = useState(false)

  const currentTrack = tracks[currentIndex]

  useEffect(() => {
    currentTrackRef.current = currentTrack
  }, [currentTrack])

  const next = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % tracks.length)
  }, [tracks.length])

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + tracks.length) % tracks.length)
  }, [tracks.length])

  // Crea el reproductor de YouTube (oculto) una sola vez
  useEffect(() => {
    let cancelled = false

    loadYoutubeApi().then((YT) => {
      if (cancelled || !containerRef.current) return

      playerRef.current = new YT.Player(containerRef.current, {
        height: '1',
        width: '1',
        playerVars: { controls: 0, disablekb: 1, playsinline: 1 },
        events: {
          onReady: (e) => {
            e.target.setVolume(volume * 100)
            setIsReady(true)
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) {
              setError(null)
              setIsPlaying(true)
              setDuration(e.target.getDuration())
            } else if (e.data === YT.PlayerState.PAUSED) {
              setIsPlaying(false)
            } else if (e.data === YT.PlayerState.ENDED) {
              setIsPlaying(false)
              next()
            }
          },
          onError: () => {
            setIsPlaying(false)
            setError(
              `No se pudo reproducir "${currentTrackRef.current.title}" desde YouTube. Verifica el link/ID configurado en playlist.js.`,
            )
          },
        },
      })
    })

    return () => {
      cancelled = true
      playerRef.current?.destroy()
      playerRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Carga (o encola) la pista actual cuando cambia el índice
  useEffect(() => {
    if (!isReady || !playerRef.current) return

    const id = extractYoutubeId(currentTrack.youtube)
    setCurrentTime(0)
    setDuration(0)

    if (!id) {
      setError(`Falta configurar el link/ID de YouTube para "${currentTrack.title}" en playlist.js.`)
      setIsPlaying(false)
      return
    }

    setError(null)
    if (shouldAutoplayRef.current) {
      playerRef.current.loadVideoById(id)
    } else {
      playerRef.current.cueVideoById(id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isReady])

  // Sondea el tiempo actual mientras suena (el IFrame API no emite "timeupdate")
  useEffect(() => {
    if (!isPlaying) return
    pollRef.current = setInterval(() => {
      const time = playerRef.current?.getCurrentTime?.()
      if (typeof time === 'number') setCurrentTime(time)
    }, 250)
    return () => clearInterval(pollRef.current)
  }, [isPlaying])

  useEffect(() => {
    if (isReady) playerRef.current?.setVolume(volume * 100)
  }, [volume, isReady])

  const play = useCallback(() => {
    shouldAutoplayRef.current = true
    if (!isReady || !playerRef.current) return

    const id = extractYoutubeId(currentTrackRef.current.youtube)
    if (!id) {
      setError(
        `Falta configurar el link/ID de YouTube para "${currentTrackRef.current.title}" en playlist.js.`,
      )
      return
    }
    playerRef.current.playVideo()
  }, [isReady])

  const pause = useCallback(() => {
    shouldAutoplayRef.current = false
    playerRef.current?.pauseVideo()
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, play, pause])

  const seek = useCallback((time) => {
    playerRef.current?.seekTo(time, true)
    setCurrentTime(time)
  }, [])

  const setVolume = useCallback((v) => {
    setVolumeState(v)
  }, [])

  const selectTrack = useCallback((index) => {
    shouldAutoplayRef.current = true
    setCurrentIndex(index)
  }, [])

  return {
    currentTrack,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    error,
    play,
    pause,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    selectTrack,
  }
}
