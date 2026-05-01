import React, { useState } from 'react'
import type { Channel, Message } from '../types'
import Icon from './Icon'
import Avatar from './Avatar'
import { api } from '../api'

interface Props {
  channel: Channel
  messages: Message[]
  pinnedIds: Set<string>
  onClose: () => void
  onChannelRenamed: () => void
  onChannelDeleted: () => void
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export default function DetailPanel({ channel, messages, pinnedIds, onClose, onChannelRenamed, onChannelDeleted }: Props) {
  const [tab, setTab] = useState<'about' | 'pinned'>('about')
  const [renaming, setRenaming] = useState(false)
  const [renameValue, setRenameValue] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [busy, setBusy] = useState(false)

  const typeLabel = channel.type === 'public' ? 'Public channel'
    : channel.type === 'private' ? 'Private channel'
    : 'Direct message'

  const title = channel.type === 'dm' ? channel.name : `#${channel.name}`

  const pinned = messages.filter(m => pinnedIds.has(m.sys_id))

  const startRename = () => {
    setRenameValue(channel.name)
    setRenaming(true)
    setConfirmDelete(false)
  }

  const submitRename = async () => {
    if (!renameValue.trim() || busy) return
    setBusy(true)
    await api.updateChannel(channel.sys_id, { name: renameValue.trim() })
    setBusy(false)
    setRenaming(false)
    onChannelRenamed()
  }

  const submitDelete = async () => {
    if (busy) return
    setBusy(true)
    await api.deleteChannel(channel.sys_id)
    setBusy(false)
    onChannelDeleted()
  }

  return (
    <aside className="sn-detail">
      <div className="sn-detail-head">
        <div>
          <div style={{ fontSize: 11, color: 'var(--sn-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Details
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{title}</div>
        </div>
        <button className="sn-icon-btn" onClick={onClose}>
          <Icon name="close" size={14} />
        </button>
      </div>
      <div className="sn-detail-tabs">
        {(['about', 'pinned'] as const).map(t => (
          <button
            key={t}
            className={'sn-detail-tab' + (tab === t ? ' is-active' : '')}
            onClick={() => setTab(t)}
          >
            {t === 'about' ? 'About' : `Pinned${pinned.length > 0 ? ` (${pinned.length})` : ''}`}
          </button>
        ))}
      </div>
      <div className="sn-detail-body">
        {tab === 'about' && (
          <div>
            <div className="sn-about-field">
              <div className="sn-about-label">Channel</div>
              <div className="sn-about-value">{title}</div>
            </div>
            {channel.description && (
              <div className="sn-about-field">
                <div className="sn-about-label">Description</div>
                <div className="sn-about-value">{channel.description}</div>
              </div>
            )}
            <div className="sn-about-field">
              <div className="sn-about-label">Type</div>
              <div className="sn-about-value">{typeLabel}</div>
            </div>

            {channel.is_owner && channel.type !== 'dm' && (
              <div style={{ marginTop: 20, borderTop: '1px solid var(--sn-border)', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {renaming ? (
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sn-text-primary)', marginBottom: 6 }}>Rename channel</div>
                    <input
                      value={renameValue}
                      onChange={e => setRenameValue(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') submitRename(); if (e.key === 'Escape') setRenaming(false) }}
                      autoFocus
                      style={{
                        width: '100%',
                        background: 'var(--sn-surface-sunken)',
                        border: '1px solid var(--sn-border-strong)',
                        borderRadius: 'var(--sn-radius-sm)',
                        padding: '6px 10px',
                        fontSize: 13,
                        color: 'var(--sn-text-primary)',
                        outline: 'none',
                        marginBottom: 8,
                      }}
                    />
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        onClick={submitRename}
                        disabled={busy}
                        style={{ flex: 1, background: 'var(--sn-primary)', color: '#fff', borderRadius: 'var(--sn-radius-sm)', padding: '6px 0', fontSize: 12, fontWeight: 600 }}
                      >
                        Save
                      </button>
                      <button onClick={() => setRenaming(false)} style={{ color: 'var(--sn-text-muted)', fontSize: 12, padding: '6px 10px' }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : confirmDelete ? (
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sn-text-primary)', marginBottom: 4 }}>Delete #{channel.name}?</div>
                    <div style={{ fontSize: 12, color: 'var(--sn-text-muted)', marginBottom: 10 }}>
                      This will permanently delete the channel and all its messages.
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        onClick={submitDelete}
                        disabled={busy}
                        style={{ flex: 1, background: 'var(--sn-semantic-critical)', color: '#fff', borderRadius: 'var(--sn-radius-sm)', padding: '6px 0', fontSize: 12, fontWeight: 600 }}
                      >
                        Delete
                      </button>
                      <button onClick={() => setConfirmDelete(false)} style={{ color: 'var(--sn-text-muted)', fontSize: 12, padding: '6px 10px' }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={startRename}
                      className="sn-detail-action-btn"
                    >
                      <Icon name="edit" size={14} />
                      Rename channel
                    </button>
                    <button
                      onClick={() => setConfirmDelete(true)}
                      className="sn-detail-action-btn sn-danger"
                    >
                      <Icon name="trash" size={14} color="var(--sn-semantic-critical)" />
                      Delete channel
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
        {tab === 'pinned' && (
          pinned.length === 0 ? (
            <div className="sn-empty">No pinned messages yet.</div>
          ) : (
            <div className="sn-pinned-list">
              {pinned.map(m => (
                <div key={m.sys_id} className="sn-pinned-item">
                  <div className="sn-pinned-head">
                    <Avatar name={m.created_by.name} id={m.created_by.sys_id} size={22} />
                    <span className="sn-pinned-name">{m.created_by.name}</span>
                    <span className="sn-pinned-time">{formatTime(m.created_on)}</span>
                  </div>
                  <div className="sn-pinned-text">{m.message}</div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </aside>
  )
}
