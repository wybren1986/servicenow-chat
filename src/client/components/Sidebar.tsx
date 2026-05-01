import React, { useState } from 'react'
import type { Channel } from '../types'
import { api } from '../api'
import Icon from './Icon'
import Avatar from './Avatar'

interface Props {
  channels: Channel[]
  activeChannel: Channel | null
  onSelectChannel: (ch: Channel) => void
  onCreateChannel: () => void
  onChannelUpdated: () => void
  filterDMs?: boolean
}

function ChannelRow({ ch, isActive, onClick }: { ch: Channel; isActive: boolean; onClick: () => void }) {
  let icon: React.ReactNode
  if (ch.type === 'dm') {
    icon = <Avatar name={ch.name} id={ch.sys_id} size={22} />
  } else if (ch.type === 'private') {
    icon = <Icon name="lock" size={14} color="var(--sn-text-muted)" />
  } else {
    icon = <Icon name="hash" size={15} color="var(--sn-text-muted)" />
  }
  return (
    <button
      className={'sn-conv' + (isActive ? ' is-active' : '')}
      onClick={onClick}
    >
      <span className="sn-conv-icon">{icon}</span>
      <span className="sn-conv-name">{ch.name}</span>
    </button>
  )
}

export default function Sidebar({ channels, activeChannel, onSelectChannel, onCreateChannel, filterDMs }: Props) {
  const [collapsed, setCollapsed] = useState({ channels: false, dms: false })
  const [query, setQuery] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')
  const [newType, setNewType] = useState<'public' | 'private'>('public')

  const publicChannels = filterDMs ? [] : channels.filter(c => c.type !== 'dm')
  const dms = channels.filter(c => c.type === 'dm')

  const filtered = (list: Channel[]) =>
    query ? list.filter(c => c.name.toLowerCase().includes(query.toLowerCase())) : list

  const create = async () => {
    if (!newName.trim()) return
    await api.createChannel({ name: newName, type: newType })
    setNewName('')
    setShowCreate(false)
    onCreateChannel()
  }

  return (
    <aside className="sn-sidebar">
      <div className="sn-workspace-head">
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--sn-text-primary)' }}>
            Comms
          </div>
          <div style={{ fontSize: 12, color: 'var(--sn-text-muted)', marginTop: 2 }}>
            {channels.length} channels
          </div>
        </div>
        <button className="sn-icon-btn" onClick={() => setShowCreate(true)} title="New channel">
          <Icon name="plus" size={16} />
        </button>
      </div>

      <div className="sn-sidebar-search">
        <Icon name="search" size={14} color="var(--sn-text-muted)" />
        <input
          type="text"
          placeholder="Jump to or search…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="sn-sidebar-scroll">
        <div className="sn-section-head">
          <button
            className="sn-section-toggle"
            onClick={() => setCollapsed(s => ({ ...s, channels: !s.channels }))}
          >
            <Icon
              name={collapsed.channels ? 'chevronRight' : 'chevronDown'}
              size={12}
              color="var(--sn-text-muted)"
            />
            <span>Channels</span>
          </button>
          <button className="sn-icon-btn-sm" onClick={() => setShowCreate(true)} title="Add channel">
            <Icon name="plus" size={12} />
          </button>
        </div>
        {!collapsed.channels && filtered(publicChannels).map(ch => (
          <ChannelRow
            key={ch.sys_id}
            ch={ch}
            isActive={activeChannel?.sys_id === ch.sys_id}
            onClick={() => onSelectChannel(ch)}
          />
        ))}

        {dms.length > 0 && (
          <>
            <div className="sn-section-head">
              <button
                className="sn-section-toggle"
                onClick={() => setCollapsed(s => ({ ...s, dms: !s.dms }))}
              >
                <Icon
                  name={collapsed.dms ? 'chevronRight' : 'chevronDown'}
                  size={12}
                  color="var(--sn-text-muted)"
                />
                <span>Direct messages</span>
              </button>
            </div>
            {!collapsed.dms && filtered(dms).map(ch => (
              <ChannelRow
                key={ch.sys_id}
                ch={ch}
                isActive={activeChannel?.sys_id === ch.sys_id}
                onClick={() => onSelectChannel(ch)}
              />
            ))}
          </>
        )}
      </div>

      {showCreate && (
        <div style={{
          margin: '8px 12px 12px',
          padding: 12,
          background: 'var(--sn-surface-raised)',
          border: '1px solid var(--sn-border)',
          borderRadius: 'var(--sn-radius-md)',
          boxShadow: 'var(--sn-shadow-md)',
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--sn-text-primary)', marginBottom: 8 }}>
            New channel
          </div>
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') create() }}
            placeholder="channel-name"
            autoFocus
            style={{
              width: '100%',
              background: 'var(--sn-surface-sunken)',
              border: '1px solid var(--sn-border)',
              borderRadius: 'var(--sn-radius-sm)',
              padding: '7px 10px',
              fontSize: 13,
              marginBottom: 8,
              outline: 'none',
              color: 'var(--sn-text-primary)',
            }}
          />
          <select
            value={newType}
            onChange={e => setNewType(e.target.value as 'public' | 'private')}
            style={{
              width: '100%',
              background: 'var(--sn-surface-sunken)',
              border: '1px solid var(--sn-border)',
              borderRadius: 'var(--sn-radius-sm)',
              padding: '7px 10px',
              fontSize: 13,
              marginBottom: 10,
              color: 'var(--sn-text-primary)',
            }}
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={create}
              style={{
                flex: 1,
                background: 'var(--sn-primary)',
                color: '#fff',
                borderRadius: 'var(--sn-radius-sm)',
                padding: '7px 0',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Create
            </button>
            <button
              onClick={() => { setShowCreate(false); setNewName('') }}
              style={{
                color: 'var(--sn-text-muted)',
                fontSize: 13,
                padding: '7px 12px',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}
