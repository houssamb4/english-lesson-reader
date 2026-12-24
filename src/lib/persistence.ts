import { useEffect, useState } from 'react'

function readValue(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

export function useStoredText(key: string): [string, (value: string) => void] {
  const [value, setValue] = useState(() => readValue(key))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, value)
    } catch {
    }
  }, [key, value])

  return [value, setValue]
}
