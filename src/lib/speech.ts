import { useCallback, useEffect, useRef, useState } from 'react'

export type SpeechLine = {
  key: string
  text: string
  rate?: number
}

export type SpeechQueue = {
  available: boolean
  activeKey: string | null
  autoPlaying: boolean
  play: (key: string) => void
  playAll: (keys?: string[]) => void
  stop: () => void
}

function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'))
  return (
    english.find((voice) => voice.lang === 'en-GB') ??
    english.find((voice) => voice.lang === 'en-US') ??
    english[0] ??
    voices[0] ??
    null
  )
}

export function useSpeechQueue(lines: SpeechLine[], active = true): SpeechQueue {
  const linesRef = useRef(lines)

  useEffect(() => {
    linesRef.current = lines
  }, [lines])

  const [available, setAvailable] = useState(false)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [autoPlaying, setAutoPlaying] = useState(false)
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null)
  const runRef = useRef(0)
  const pauseTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!speechSupported()) return

    const syncVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length === 0) return
      voiceRef.current = pickVoice(voices)
      setAvailable(true)
    }

    syncVoices()
    window.speechSynthesis.addEventListener('voiceschanged', syncVoices)
    const retry = window.setTimeout(syncVoices, 800)

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', syncVoices)
      window.clearTimeout(retry)
    }
  }, [])

  const stop = useCallback(() => {
    runRef.current += 1
    window.clearTimeout(pauseTimer.current)
    if (speechSupported()) window.speechSynthesis.cancel()
    setActiveKey(null)
    setAutoPlaying(false)
  }, [])

  useEffect(() => () => {
    runRef.current += 1
    window.clearTimeout(pauseTimer.current)
    if (speechSupported()) window.speechSynthesis.cancel()
  }, [])

  useEffect(() => {
    if (!active) stop()
  }, [active, stop])

  const runSequence = useCallback(
    (keys: string[], auto: boolean) => {
      if (!available || !speechSupported() || keys.length === 0) return

      runRef.current += 1
      const run = runRef.current
      window.clearTimeout(pauseTimer.current)
      window.speechSynthesis.cancel()

      let index = 0
      setAutoPlaying(auto)

      const speakCurrent = () => {
        if (run !== runRef.current) return
        const key = keys[index]
        if (key === undefined) {
          setActiveKey(null)
          setAutoPlaying(false)
          return
        }
        const line = linesRef.current.find((candidate) => candidate.key === key)
        if (!line) {
          setActiveKey(null)
          setAutoPlaying(false)
          return
        }

        const utterance = new SpeechSynthesisUtterance(line.text)
        const voice = voiceRef.current
        if (voice) {
          utterance.voice = voice
          utterance.lang = voice.lang
        } else {
          utterance.lang = 'en-GB'
        }
        utterance.rate = line.rate ?? 0.92
        utterance.pitch = 1

        utterance.onend = () => {
          if (run !== runRef.current) return
          setActiveKey(null)
          if (index + 1 < keys.length) {
            pauseTimer.current = window.setTimeout(() => {
              if (run !== runRef.current) return
              index += 1
              speakCurrent()
            }, 180)
          } else {
            setAutoPlaying(false)
          }
        }
        utterance.onerror = () => {
          if (run !== runRef.current) return
          setActiveKey(null)
          setAutoPlaying(false)
        }

        setActiveKey(key)
        window.speechSynthesis.speak(utterance)
      }

      speakCurrent()
    },
    [available],
  )

  const play = useCallback(
    (key: string) => {
      if (activeKey === key) {
        stop()
        return
      }
      runSequence([key], false)
    },
    [activeKey, runSequence, stop],
  )

  const playAll = useCallback(
    (keys?: string[]) => {
      if (autoPlaying && activeKey) {
        stop()
        return
      }
      runSequence(keys ?? linesRef.current.map((line) => line.key), true)
    },
    [activeKey, autoPlaying, runSequence, stop],
  )

  return { available, activeKey, autoPlaying, play, playAll, stop }
}
