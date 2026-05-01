import React from 'react'

const COLORS = [
  '#2e5ce5', '#6d28b6', '#0d8f7a', '#b8471e',
  '#2075c2', '#a03575', '#3a7a2e', '#8a5a1b',
]

function colorFor(seed: string): string {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) & 0xffff
  return COLORS[h % COLORS.length]
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/)
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase()
}

interface Props {
  name: string
  id?: string
  size?: number
}

export default function Avatar({ name, id, size = 32 }: Props) {
  const color = colorFor(id ?? name)
  const initials = initialsFor(name)
  const fontSize = Math.round(size * 0.38)
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%',
      background: color, color: '#fff',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 600, fontSize, letterSpacing: '0.02em',
      flexShrink: 0,
    }}>
      {initials}
    </span>
  )
}
