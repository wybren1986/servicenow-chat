import React from 'react'
import Icon from './Icon'
import Avatar from './Avatar'

interface Props {
  active: string
  setActive: (id: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const ITEMS = [
  { id: 'home', icon: 'home' as const, label: 'Home' },
  { id: 'dm', icon: 'dm' as const, label: 'DMs' },
  { id: 'mentions', icon: 'mention' as const, label: 'Mentions' },
  { id: 'threads', icon: 'thread' as const, label: 'Threads' },
  { id: 'files', icon: 'file' as const, label: 'Files' },
]

export default function NavRail({ active, setActive, theme, onToggleTheme }: Props) {
  return (
    <nav className="sn-rail">
      <div className="sn-rail-brand" aria-label="Comms">
        <div className="sn-rail-logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 8 Q4 4 8 4 L16 4 Q20 4 20 8 L20 14 Q20 18 16 18 L12 18 L8 22 L8 18 Q4 18 4 14 Z"
              fill="var(--sn-primary)"
            />
            <circle cx="9" cy="11" r="1.4" fill="#fff" />
            <circle cx="13" cy="11" r="1.4" fill="#fff" />
          </svg>
        </div>
      </div>
      <div className="sn-rail-items">
        {ITEMS.map(item => (
          <button
            key={item.id}
            className={'sn-rail-btn' + (active === item.id ? ' is-active' : '')}
            onClick={() => setActive(item.id)}
          >
            <Icon name={item.icon} size={20} />
            <span className="sn-rail-label">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="sn-rail-foot">
        <button className="sn-rail-btn" onClick={onToggleTheme} title="Toggle theme">
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          <span className="sn-rail-label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button className="sn-rail-btn" title="Settings">
          <Icon name="settings" size={20} />
          <span className="sn-rail-label">Settings</span>
        </button>
      </div>
    </nav>
  )
}
