import React, { useState, useEffect, useRef } from 'react'
import type { Channel, Message } from './types'
import NavRail from './components/NavRail'
import Sidebar from './components/Sidebar'
import MessageItem, { DayDivider } from './components/MessageItem'
import MessageInput from './components/MessageInput'
import ThreadPanel from './components/ThreadPanel'
import DetailPanel from './components/DetailPanel'
import MentionsPanel from './components/MentionsPanel'
import Icon from './components/Icon'
import Avatar from './components/Avatar'
import { useMessages } from './hooks/useMessages'
import { useChannels } from './hooks/useChannels'

interface Reaction {
  emoji: string
  users: string[]
}

function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key)
      return s !== null ? JSON.parse(s) : initial
    } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)) } catch {}
  }, [key, v])
  return [v, setV]
}

function ConversationHeader({
  channel,
  onToggleDetail,
  detailOpen,
}: {
  channel: Channel
  onToggleDetail: () => void
  detailOpen: boolean
}) {
  const typeIcon = channel.type === 'dm'
    ? <Avatar name={channel.name} id={channel.sys_id} size={28} />
    : channel.type === 'private'
      ? <Icon name="lock" size={16} color="var(--sn-text-secondary)" />
      : <Icon name="hash" size={18} color="var(--sn-text-secondary)" />

  const title = channel.name
  const sub = channel.description || (channel.type === 'public' ? 'Public channel' : channel.type === 'private' ? 'Private channel' : 'Direct message')

  return (
    <header className="sn-conv-head">
      <div className="sn-conv-head-main">
        <span className="sn-conv-head-icon">{typeIcon}</span>
        <div className="sn-conv-head-text">
          <h1>{title}</h1>
          {sub && <div className="sn-conv-head-sub">{sub}</div>}
        </div>
      </div>
      <div className="sn-conv-head-actions">
        <button className="sn-icon-btn" title="Notifications">
          <Icon name="bell" size={16} />
        </button>
        <button className="sn-icon-btn" title="Search">
          <Icon name="search" size={16} />
        </button>
        <button
          className={'sn-icon-btn' + (detailOpen ? ' is-active' : '')}
          onClick={onToggleDetail}
          title="Details"
        >
          <Icon name="settings" size={16} />
        </button>
      </div>
    </header>
  )
}

export default function App() {
  const { channels, refresh: refreshChannels } = useChannels()
  const [activeChannel, setActiveChannel] = useLocalStorage<Channel | null>('sn-active-ch', null)
  const [activeThread, setActiveThread] = useState<Message | null>(null)
  const [detailOpen, setDetailOpen] = useLocalStorage<boolean>('sn-detail-open', false)
  const [railTab, setRailTab] = useState('home')
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('sn-theme', 'light')

  // Client-side reactions & pins
  const [reactions, setReactions] = useState<Record<string, Reaction[]>>({})
  const [pinnedIds, setPinnedIds] = useState<Set<string>>(new Set())

  const { messages, refresh } = useMessages(activeChannel?.sys_id ?? null)

  const scrollRef = useRef<HTMLDivElement>(null)

  // Keep activeChannel in sync with the refreshed channels list (e.g. after rename)
  useEffect(() => {
    if (!activeChannel) return
    const updated = channels.find(c => c.sys_id === activeChannel.sys_id)
    if (updated && updated.name !== activeChannel.name) setActiveChannel(updated)
  }, [channels])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const selectChannel = (ch: Channel) => {
    setActiveChannel(ch)
    setActiveThread(null)
  }

  const reactToMsg = (msgId: string, emoji: string) => {
    setReactions(prev => {
      const current = prev[msgId] ?? []
      const idx = current.findIndex(r => r.emoji === emoji)
      let next: Reaction[]
      if (idx >= 0) {
        const r = current[idx]
        if (r.users.includes('me')) {
          const users = r.users.filter(u => u !== 'me')
          next = users.length === 0
            ? current.filter((_, i) => i !== idx)
            : current.map((r2, i) => i === idx ? { ...r2, users } : r2)
        } else {
          next = current.map((r2, i) => i === idx ? { ...r2, users: [...r2.users, 'me'] } : r2)
        }
      } else {
        next = [...current, { emoji, users: ['me'] }]
      }
      return { ...prev, [msgId]: next }
    })
  }

  const togglePin = (msgId: string) => {
    setPinnedIds(prev => {
      const next = new Set(prev)
      if (next.has(msgId)) next.delete(msgId)
      else next.add(msgId)
      return next
    })
  }

  const openThread = (msg: Message) => {
    setActiveThread(msg)
    setDetailOpen(false)
  }

  // Group messages by day
  const grouped: Array<{ kind: 'day'; ts: string } | { kind: 'msg'; msg: Message; prev: Message | null }> = []
  let lastDay = ''
  messages.forEach((m, i) => {
    const day = new Date(m.created_on).toDateString()
    if (day !== lastDay) {
      grouped.push({ kind: 'day', ts: m.created_on })
      lastDay = day
    }
    grouped.push({ kind: 'msg', msg: m, prev: i > 0 ? messages[i - 1] : null })
  })

  const placeholder = activeChannel
    ? activeChannel.type === 'dm'
      ? `Message ${activeChannel.name}`
      : `Message #${activeChannel.name}`
    : ''

  return (
    <div className="sn-app">
      <NavRail
        active={railTab}
        setActive={setRailTab}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />
      <Sidebar
        channels={channels}
        activeChannel={activeChannel}
        onSelectChannel={ch => { selectChannel(ch); setRailTab('home') }}
        onCreateChannel={refreshChannels}
        onChannelUpdated={() => {
          refreshChannels()
          // If the active channel was deleted, deselect it
          if (activeChannel) {
            const still = channels.find(c => c.sys_id === activeChannel.sys_id)
            if (!still) setActiveChannel(null)
          }
        }}
        filterDMs={railTab === 'dm'}
      />

      {railTab === 'mentions' && (
        <MentionsPanel
          onJumpToChannel={id => {
            const ch = channels.find(c => c.sys_id === id)
            if (ch) { selectChannel(ch); setRailTab('home') }
          }}
        />
      )}

      {railTab !== 'mentions' && <main className="sn-main">
        {activeChannel ? (
          <>
            <ConversationHeader
              channel={activeChannel}
              detailOpen={detailOpen}
              onToggleDetail={() => {
                setDetailOpen(!detailOpen)
                if (!detailOpen) setActiveThread(null)
              }}
            />
            <div className="sn-msg-scroll" ref={scrollRef}>
              <div className="sn-msg-list">
                {grouped.map((item, i) =>
                  item.kind === 'day'
                    ? <DayDivider key={'d' + i} date={item.ts} />
                    : <MessageItem
                        key={item.msg.sys_id}
                        message={item.msg}
                        prev={item.prev && new Date(item.prev.created_on).toDateString() === new Date(item.msg.created_on).toDateString() ? item.prev : null}
                        reactions={reactions[item.msg.sys_id] ?? []}
                        pinned={pinnedIds.has(item.msg.sys_id)}
                        onReact={emoji => reactToMsg(item.msg.sys_id, emoji)}
                        onThread={() => openThread(item.msg)}
                        onPin={() => togglePin(item.msg.sys_id)}
                      />
                )}
              </div>
            </div>
            <div className="sn-composer-wrap">
              <MessageInput
                channelId={activeChannel.sys_id}
                placeholder={placeholder}
                onSent={refresh}
              />
              <div className="sn-composer-hint">
                <kbd>Shift</kbd> + <kbd>Return</kbd> for new line
              </div>
            </div>
          </>
        ) : (
          <div className="sn-empty-state">
            <div className="sn-empty-state-icon">
              <Icon name="dm" size={28} color="var(--sn-text-muted)" />
            </div>
            <h2>Welcome to Comms</h2>
            <p>Select a channel or start a conversation</p>
          </div>
        )}
      </main>

      }

      {activeThread && activeChannel && (
        <ThreadPanel
          parentMessage={activeThread}
          channelId={activeChannel.sys_id}
          onClose={() => setActiveThread(null)}
          onReplySent={refresh}
        />
      )}

      {detailOpen && !activeThread && activeChannel && (
        <DetailPanel
          channel={activeChannel}
          messages={messages}
          pinnedIds={pinnedIds}
          onClose={() => setDetailOpen(false)}
          onChannelRenamed={refreshChannels}
          onChannelDeleted={() => { setActiveChannel(null); setDetailOpen(false); refreshChannels() }}
        />
      )}
    </div>
  )
}
