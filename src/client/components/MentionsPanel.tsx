import React, { useEffect, useState } from 'react'
import type { Message } from '../types'
import { api } from '../api'
import Avatar from './Avatar'
import Icon from './Icon'

function formatTime(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const sameDay = d.toDateString() === now.toDateString()
  if (sameDay) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' })
}

function MessageText({ text }: { text: string }) {
  const parts = text.split(/(@\S+)/g)
  return (
    <span>
      {parts.map((part, i) =>
        part.startsWith('@')
          ? <span key={i} className="sn-mention">{part}</span>
          : <span key={i}>{part}</span>
      )}
    </span>
  )
}

interface Props {
  onJumpToChannel: (channelSysId: string) => void
}

export default function MentionsPanel({ onJumpToChannel }: Props) {
  const [mentions, setMentions] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.getMentions()
      .then(data => setMentions(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="sn-main">
      <header className="sn-conv-head">
        <div className="sn-conv-head-main">
          <span className="sn-conv-head-icon">
            <Icon name="mention" size={18} color="var(--sn-text-secondary)" />
          </span>
          <div className="sn-conv-head-text">
            <h1>Mentions</h1>
            <div className="sn-conv-head-sub">Messages where you're mentioned</div>
          </div>
        </div>
      </header>

      <div className="sn-msg-scroll">
        {loading ? (
          <div className="sn-empty">Loading…</div>
        ) : mentions.length === 0 ? (
          <div className="sn-empty-state">
            <div className="sn-empty-state-icon">
              <Icon name="mention" size={28} color="var(--sn-text-muted)" />
            </div>
            <h2>No mentions yet</h2>
            <p>You'll see messages here when someone @mentions you</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {mentions.map(msg => (
              <div
                key={msg.sys_id}
                style={{
                  display: 'flex', gap: 12,
                  padding: '12px 24px',
                  borderBottom: '1px solid var(--sn-border-subtle)',
                  cursor: msg.channel ? 'pointer' : 'default',
                  transition: 'background 0.05s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--sn-hover)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                onClick={() => msg.channel && onJumpToChannel(msg.channel.sys_id)}
              >
                <Avatar name={msg.created_by.name} id={msg.created_by.sys_id} size={36} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--sn-text-primary)' }}>
                      {msg.created_by.name}
                    </span>
                    {msg.channel && (
                      <span style={{
                        fontSize: 12, color: 'var(--sn-primary)',
                        display: 'flex', alignItems: 'center', gap: 3,
                      }}>
                        <Icon name="hash" size={11} />
                        {msg.channel.name}
                      </span>
                    )}
                    <span style={{ fontSize: 11, color: 'var(--sn-text-muted)', marginLeft: 'auto' }}>
                      {formatTime(msg.created_on)}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--sn-text-primary)', lineHeight: 1.5 }}>
                    <MessageText text={msg.message} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
