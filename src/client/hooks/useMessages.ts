import { useState, useEffect, useCallback } from 'react'
import { api } from '../api'
import type { Message } from '../types'

export function useMessages(channelId: string | null, threadId?: string | null) {
  const [messages, setMessages] = useState<Message[]>([])

  const load = useCallback(async () => {
    if (!channelId) return
    try {
      const data = await api.getMessages(channelId, undefined, threadId || undefined)
      const arr = Array.isArray(data) ? data : []
      setMessages(arr)
    } catch {
      // API not ready yet
    }
  }, [channelId, threadId])

  useEffect(() => {
    setMessages([])
  }, [channelId, threadId])

  useEffect(() => {
    load()
    const interval = setInterval(load, 3000)
    return () => clearInterval(interval)
  }, [load])

  return { messages, refresh: load }
}
