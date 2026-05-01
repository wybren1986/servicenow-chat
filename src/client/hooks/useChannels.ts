import { useState, useEffect, useCallback } from 'react'
import { api } from '../api'
import type { Channel } from '../types'

export function useChannels() {
  const [channels, setChannels] = useState<Channel[]>([])

  const refresh = useCallback(async () => {
    try {
      const data = await api.getChannels()
      setChannels(Array.isArray(data) ? data : [])
    } catch {
      setChannels([])
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { channels, refresh }
}
