import React from 'react'
import type { Message } from '../types'
import MessageInput from './MessageInput'
import Avatar from './Avatar'
import Icon from './Icon'
import { useMessages } from '../hooks/useMessages'

interface Props {
  parentMessage: Message
  channelId: string
  onClose: () => void
  onReplySent?: () => void
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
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

export default function ThreadPanel({ parentMessage, channelId, onClose, onReplySent }: Props) {
  const { messages, refresh } = useMessages(channelId, parentMessage.sys_id)

  const handleReplySent = () => {
    refresh()
    onReplySent?.()
  }

  return (
    <aside className="sn-thread">
      <div className="sn-detail-head">
        <div>
          <div style={{ fontSize: 11, color: 'var(--sn-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Thread
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
            {messages.length} {messages.length === 1 ? 'reply' : 'replies'}
          </div>
        </div>
        <button className="sn-icon-btn" onClick={onClose}>
          <Icon name="close" size={14} />
        </button>
      </div>

      <div className="sn-thread-body">
        {/* Parent message */}
        <div className="sn-msg sn-thread-parent">
          <div className="sn-msg-gutter">
            <Avatar name={parentMessage.created_by.name} id={parentMessage.created_by.sys_id} size={36} />
          </div>
          <div className="sn-msg-body">
            <div className="sn-msg-meta">
              <span className="sn-msg-author">{parentMessage.created_by.name}</span>
              <span className="sn-msg-time">{formatTime(parentMessage.created_on)}</span>
            </div>
            <div className="sn-msg-text">
              <MessageText text={parentMessage.message} />
            </div>
          </div>
        </div>

        {messages.length > 0 && (
          <div className="sn-thread-divider">
            <span>{messages.length} {messages.length === 1 ? 'reply' : 'replies'}</span>
            <span className="sn-thread-divider-line" />
          </div>
        )}

        {messages.map((msg, i) => {
          const prev = i > 0 ? messages[i - 1] : null
          const grouped = prev?.created_by.sys_id === msg.created_by.sys_id
            && (new Date(msg.created_on).getTime() - new Date(prev!.created_on).getTime() < 5 * 60 * 1000)
          return (
            <div key={msg.sys_id} className={'sn-msg' + (grouped ? ' sn-msg-grouped' : '')}>
              <div className="sn-msg-gutter">
                {grouped
                  ? <span className="sn-msg-timestamp-hover">{formatTime(msg.created_on)}</span>
                  : <Avatar name={msg.created_by.name} id={msg.created_by.sys_id} size={32} />
                }
              </div>
              <div className="sn-msg-body">
                {!grouped && (
                  <div className="sn-msg-meta">
                    <span className="sn-msg-author">{msg.created_by.name}</span>
                    <span className="sn-msg-time">{formatTime(msg.created_on)}</span>
                  </div>
                )}
                <div className="sn-msg-text">
                  <MessageText text={msg.message} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="sn-thread-composer">
        <MessageInput
          channelId={channelId}
          parentMessageId={parentMessage.sys_id}
          onSent={handleReplySent}
        />
      </div>
    </aside>
  )
}
