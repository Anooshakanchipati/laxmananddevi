import { useEffect, useRef, useState } from 'react'
import { Music, Music2 } from 'lucide-react'

function MusicPlayer({ visible = true }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    let mounted = true
    const audio = audioRef.current

    const removeGestureListeners = () => {
      document.removeEventListener('pointerdown', startFromGesture)
      document.removeEventListener('keydown', startFromGesture)
    }

    const startFromGesture = async () => {
      if (!audio) return

      try {
        await audio.play()
        if (mounted) {
          setPlaying(true)
          setStatus('Music on')
        }
        removeGestureListeners()
      } catch {
        if (mounted) setStatus('Interact with the page to start music')
      }
    }

    document.addEventListener('pointerdown', startFromGesture)
    document.addEventListener('keydown', startFromGesture)
    void startFromGesture()

    return () => {
      mounted = false
      removeGestureListeners()
      audio?.pause()
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      setStatus('Music off')
      return
    }

    try {
      await audio.play()
      setPlaying(true)
      setStatus('Music on')
    } catch {
      setPlaying(false)
      setStatus('Music playback is unavailable. Try again.')
    }
  }

  return (
    <div className="music-player">
      <audio ref={audioRef} src="/music/wedding-music.mp3" loop preload="auto" autoPlay />
      {visible && (
        <button type="button" onClick={toggleMusic} aria-label={playing ? 'Turn music off' : 'Turn music on'}>
          {playing ? <Music2 size={18} /> : <Music size={18} />}
          <span>{playing ? 'MUSIC ON' : 'MUSIC OFF'}</span>
        </button>
      )}
      <span className="sr-only" role="status" aria-live="polite">{status}</span>
    </div>
  )
}

export default MusicPlayer
