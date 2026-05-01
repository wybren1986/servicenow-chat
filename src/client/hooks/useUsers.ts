import { useState, useCallback } from 'react'
import { api } from '../api'
import type { User } from '../types'

export function useUsers() {
  const [users, setUsers] = useState<User[]>([])

  const search = useCallback(async (q: string) => {
    if (!q) {
      setUsers([])
      return
    }
    const data = await api.searchUsers(q)
    setUsers(data)
  }, [])

  return { users, search }
}
