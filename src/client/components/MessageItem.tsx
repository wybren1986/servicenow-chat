import React from 'react'
import type { Attachment, Message } from '../types'
import Icon from './Icon'
import Avatar from './Avatar'

const EXT_COLORS: Record<string, string> = {
  PDF: '#c23c3c', DOCX: '#2e5ce5', DOC: '#2e5ce5',
  XLSX: '#1e7d3a', XLS: '#1e7d3a',
  PNG: '#7c3aed', JPG: '#7c3aed', JPEG: '#7c3aed', GIF: '#7c3aed', SVG: '#7c3aed',
  MP4: '#e65c00', MOV: '#e65c00',
  ZIP: '#5c5c5c', RAR: '#5c5c5c',
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function AttachmentChip({ att }: { att: Attachment }) {
  const ext = att.name.split('.').pop()?.toUpperCase() ?? 'FILE'
  const isImage = ['PNG','JPG','JPEG','GIF','SVG','WEBP'].includes(ext)
  const downloadUrl = `/api/now/attachment/${att.sys_id}/file`
  return (
    <a
      href={downloadUrl}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        marginTop: 6,
        padding: '10px 12px',
        background: 'var(--sn-surface-sunken)',
        border: '1px solid var(--sn-border)',
        borderRadius: 'var(--sn-radius-md)',
        maxWidth: 380,
        textDecoration: 'none',
        transition: 'border-color 0.1s',
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--sn-border-strong)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--sn-border)')}
    >
      <div style={{
        width: 36, height: 44,
        borderRadius: 4,
        background: EXT_COLORS[ext] ?? '#6b7280',
        color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10, fontWeight: 700,
        flexShrink: 0,
        boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.12)',
      }}>
        {isImage ? <Icon name="image" size={18} color="#fff" /> : ext}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--sn-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {att.name}
        </div>
        <div style={{ fontSize: 11, color: 'var(--sn-text-muted)' }}>{formatBytes(att.size_bytes)}</div>
      </div>
      <Icon name="more" size={14} color="var(--sn-text-muted)" />
    </a>
  )
}

interface Reaction {
  emoji: string
  users: string[]
}

interface Props {
  message: Message
  prev: Message | null
  reactions: Reaction[]
  pinned: boolean
  onReact: (emoji: string) => void
  onThread: () => void
  onPin: () => void
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

function formatDayLabel(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) return 'Today'
  const yd = new Date(now); yd.setDate(now.getDate() - 1)
  if (d.toDateString() === yd.toDateString()) return 'Yesterday'
  return d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
}

export function DayDivider({ date }: { date: string }) {
  return (
    <div className="sn-day-divider">
      <span className="sn-day-divider-line" />
      <span className="sn-day-divider-chip">{formatDayLabel(date)}</span>
      <span className="sn-day-divider-line" />
    </div>
  )
}

function renderInline(text: string): React.ReactNode[] {
  // Parse inline markdown: **bold**, _italic_, `code`, [text](url), @mention
  const tokens = text.split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`|\[[^\]]+\]\([^)]+\)|@\S+)/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**'))
      return <strong key={i}>{tok.slice(2, -2)}</strong>
    if (tok.startsWith('_') && tok.endsWith('_') && tok.length > 2)
      return <em key={i}>{tok.slice(1, -1)}</em>
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2)
      return <code key={i} style={{ fontFamily: 'var(--sn-font-mono)', fontSize: '0.9em', background: 'var(--sn-surface-sunken)', padding: '1px 5px', borderRadius: 3, border: '1px solid var(--sn-border)' }}>{tok.slice(1, -1)}</code>
    const linkMatch = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch)
      return <a key={i} href={linkMatch[2]} target="_blank" rel="noreferrer" style={{ color: 'var(--sn-primary)' }}>{linkMatch[1]}</a>
    if (tok.startsWith('@'))
      return <span key={i} className="sn-mention">{tok}</span>
    return <span key={i}>{tok}</span>
  })
}

function MessageText({ text }: { text: string }) {
  // Split into lines, handle bullet lists
  const lines = text.split('\n')
  const nodes: React.ReactNode[] = []
  let bulletBuffer: string[] = []

  const flushBullets = () => {
    if (bulletBuffer.length > 0) {
      nodes.push(
        <ul key={`ul-${nodes.length}`} style={{ margin: '4px 0', paddingLeft: 20 }}>
          {bulletBuffer.map((item, i) => <li key={i} style={{ lineHeight: 1.55 }}>{renderInline(item)}</li>)}
        </ul>
      )
      bulletBuffer = []
    }
  }

  lines.forEach((line, i) => {
    const bulletMatch = line.match(/^[-*] (.+)$/)
    if (bulletMatch) {
      bulletBuffer.push(bulletMatch[1])
    } else {
      flushBullets()
      nodes.push(
        <span key={i}>
          {renderInline(line)}
          {i < lines.length - 1 && <br />}
        </span>
      )
    }
  })
  flushBullets()

  return <span>{nodes}</span>
}

export default function MessageItem({ message, prev, reactions, pinned, onReact, onThread, onPin }: Props) {
  const prevSameUser = prev?.created_by.sys_id === message.created_by.sys_id
  const prevTime = prev ? new Date(prev.created_on).getTime() : 0
  const thisTime = new Date(message.created_on).getTime()
  const grouped = prevSameUser && (thisTime - prevTime < 5 * 60 * 1000)

  return (
    <div className={
      'sn-msg'
      + (grouped ? ' sn-msg-grouped' : '')
      + (pinned ? ' is-pinned' : '')
    }>
      <div className="sn-msg-gutter">
        {grouped
          ? <span className="sn-msg-timestamp-hover">{formatTime(message.created_on)}</span>
          : <Avatar name={message.created_by.name} id={message.created_by.sys_id} size={36} />
        }
      </div>

      <div className="sn-msg-body">
        {!grouped && (
          <div className="sn-msg-meta">
            <span className="sn-msg-author">{message.created_by.name}</span>
            <span className="sn-msg-time">{formatTime(message.created_on)}</span>
            {pinned && (
              <span className="sn-msg-pinned-chip">
                <Icon name="pin" size={11} /> Pinned
              </span>
            )}
          </div>
        )}
        <div className="sn-msg-text">
          <MessageText text={message.message} />
        </div>

        {reactions.length > 0 && (
          <div className="sn-reactions">
            {reactions.map((r, i) => {
              const mine = r.users.includes('me')
              return (
                <button
                  key={i}
                  className={'sn-reaction' + (mine ? ' is-mine' : '')}
                  onClick={() => onReact(r.emoji)}
                >
                  <span>{r.emoji}</span>
                  <span className="sn-reaction-count">{r.users.length}</span>
                </button>
              )
            })}
            <button className="sn-reaction sn-reaction-add" onClick={() => onReact('👍')}>
              <Icon name="emoji" size={14} color="var(--sn-text-muted)" />
              <Icon name="plus" size={10} color="var(--sn-text-muted)" />
            </button>
          </div>
        )}

        {message.attachments?.map(att => (
          <AttachmentChip key={att.sys_id} att={att} />
        ))}

        {message.reply_count > 0 && (
          <button className="sn-thread-chip" onClick={onThread}>
            <div className="sn-thread-chip-avatars" />
            <span className="sn-thread-chip-count">{message.reply_count} {message.reply_count === 1 ? 'reply' : 'replies'}</span>
            <span className="sn-thread-chip-open">View thread →</span>
          </button>
        )}
      </div>

      <div className="sn-msg-actions">
        <button className="sn-msg-action" title="React" onClick={() => onReact('👍')}>
          <Icon name="emoji" size={15} />
        </button>
        <button className="sn-msg-action" title="Reply in thread" onClick={onThread}>
          <Icon name="thread" size={15} />
        </button>
        <button
          className={'sn-msg-action' + (pinned ? ' is-active' : '')}
          title={pinned ? 'Unpin' : 'Pin'}
          onClick={onPin}
        >
          <Icon name="pin" size={15} />
        </button>
        <button className="sn-msg-action" title="More">
          <Icon name="more" size={15} />
        </button>
      </div>
    </div>
  )
}
