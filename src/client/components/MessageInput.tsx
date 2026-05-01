import React, { useState, useRef, useCallback } from 'react'
import { api } from '../api'
import type { User } from '../types'
import Icon from './Icon'
import Avatar from './Avatar'
import EmojiPicker from './EmojiPicker'

interface Props {
  channelId: string
  parentMessageId?: string
  placeholder?: string
  onSent: () => void
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function wrapSelection(
  textarea: HTMLTextAreaElement,
  before: string,
  after: string,
  placeholder = 'text',
): string {
  const { selectionStart: s, selectionEnd: e, value } = textarea
  const selected = value.slice(s, e) || placeholder
  const next = value.slice(0, s) + before + selected + after + value.slice(e)
  const newStart = s + before.length
  const newEnd = newStart + selected.length
  setTimeout(() => {
    textarea.focus()
    textarea.setSelectionRange(newStart, newEnd)
  }, 0)
  return next
}

export default function MessageInput({ channelId, parentMessageId, placeholder, onSent }: Props) {
  const [text, setText] = useState('')
  const [mentionUsers, setMentionUsers] = useState<User[]>([])
  const [mentions, setMentions] = useState<User[]>([])
  const [showMentionPicker, setShowMentionPicker] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [pendingFiles, setPendingFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleChange = async (val: string) => {
    setText(val)
    const match = val.match(/@(\w+)$/)
    if (match) {
      const users = await api.searchUsers(match[1])
      setMentionUsers(Array.isArray(users) ? users : [])
      setShowMentionPicker(true)
    } else {
      setShowMentionPicker(false)
    }
  }

  const format = useCallback((before: string, after: string, ph?: string) => {
    const ta = inputRef.current
    if (!ta) return
    setText(wrapSelection(ta, before, after, ph))
  }, [])

  const pickMention = (user: User) => {
    setText(t => t.replace(/@\w+$/, `@${user.name} `))
    setMentions(prev => [...prev, user])
    setShowMentionPicker(false)
    inputRef.current?.focus()
  }

  const insertEmoji = (emoji: string) => {
    const ta = inputRef.current
    if (!ta) return
    const { selectionStart: s, value } = ta
    const next = value.slice(0, s) + emoji + value.slice(s)
    setText(next)
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s + emoji.length, s + emoji.length) }, 0)
  }

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    setPendingFiles(prev => [...prev, ...Array.from(files)])
  }

  const removeFile = (index: number) => {
    setPendingFiles(prev => prev.filter((_, i) => i !== index))
  }

  const send = async () => {
    if (!text.trim() && pendingFiles.length === 0) return
    setUploading(true)
    try {
      const result = await api.sendMessage({
        channel: channelId,
        message: text || ' ',
        parent_message: parentMessageId ?? null,
        mentions: mentions.map(u => u.sys_id),
      })
      if (result?.sys_id && pendingFiles.length > 0) {
        await Promise.all(pendingFiles.map(f => api.uploadAttachment(result.sys_id, f)))
      }
      setText('')
      setMentions([])
      setPendingFiles([])
      setShowMentionPicker(false)
      onSent()
    } finally {
      setUploading(false)
    }
  }

  const defaultPlaceholder = parentMessageId
    ? 'Reply in thread…'
    : placeholder ?? 'Send a message…'

  const canSend = (text.trim().length > 0 || pendingFiles.length > 0) && !uploading

  return (
    <div style={{ position: 'relative' }}>
      {/* Mention picker */}
      {showMentionPicker && mentionUsers.length > 0 && (
        <div className="sn-mention-picker">
          {mentionUsers.map(u => (
            <div key={u.sys_id} className="sn-mention-item" onClick={() => pickMention(u)}>
              <Avatar name={u.name} id={u.sys_id} size={24} />
              <span>{u.name}</span>
              <span style={{ color: 'var(--sn-text-muted)', fontSize: 12 }}>{u.email}</span>
            </div>
          ))}
        </div>
      )}

      {/* Emoji picker */}
      {showEmojiPicker && (
        <EmojiPicker
          onSelect={insertEmoji}
          onClose={() => setShowEmojiPicker(false)}
        />
      )}

      <div className="sn-composer">
        {/* Formatting toolbar */}
        <div className="sn-composer-tools">
          <button className="sn-composer-tool" title="Bold (Ctrl+B)" onClick={() => format('**', '**', 'bold text')}>
            <Icon name="bold" size={15} />
          </button>
          <button className="sn-composer-tool" title="Italic (Ctrl+I)" onClick={() => format('_', '_', 'italic text')}>
            <Icon name="italic" size={15} />
          </button>
          <button className="sn-composer-tool" title="Code (Ctrl+E)" onClick={() => format('`', '`', 'code')}>
            <Icon name="code" size={15} />
          </button>
          <button className="sn-composer-tool" title="Link" onClick={() => format('[', '](url)', 'link text')}>
            <Icon name="link" size={15} />
          </button>
          <span className="sn-composer-sep" />
          <button className="sn-composer-tool" title="Bulleted list" onClick={() => {
            const ta = inputRef.current
            if (!ta) return
            const { selectionStart: s, selectionEnd: e, value } = ta
            const selected = value.slice(s, e)
            const bulleted = selected
              ? selected.split('\n').map(l => `- ${l}`).join('\n')
              : '- item'
            const next = value.slice(0, s) + bulleted + value.slice(e)
            setText(next)
            setTimeout(() => { ta.focus(); ta.setSelectionRange(s, s + bulleted.length) }, 0)
          }}>
            <Icon name="list" size={15} />
          </button>
          <button className="sn-composer-tool" title="Mention" style={{ fontWeight: 700, fontSize: 14 }}
            onClick={() => {
              const ta = inputRef.current
              if (!ta) return
              const { selectionStart: s, value } = ta
              const next = value.slice(0, s) + '@' + value.slice(s)
              setText(next)
              setTimeout(() => { ta.focus(); ta.setSelectionRange(s + 1, s + 1) }, 0)
            }}>
            @
          </button>
        </div>

        {/* Pending file chips */}
        {pendingFiles.length > 0 && (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 6,
            padding: '8px 12px 0',
          }}>
            {pendingFiles.map((file, i) => {
              const ext = file.name.split('.').pop()?.toUpperCase() ?? 'FILE'
              const extColors: Record<string, string> = {
                PDF: '#c23c3c', DOCX: '#2e5ce5', DOC: '#2e5ce5',
                XLSX: '#1e7d3a', XLS: '#1e7d3a', PNG: '#7c3aed',
                JPG: '#7c3aed', JPEG: '#7c3aed', GIF: '#7c3aed', SVG: '#7c3aed',
              }
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 10px',
                  background: 'var(--sn-surface-sunken)',
                  border: '1px solid var(--sn-border)',
                  borderRadius: 'var(--sn-radius-md)',
                  maxWidth: 240,
                }}>
                  <span style={{
                    background: extColors[ext] ?? '#6b7280',
                    color: '#fff',
                    fontSize: 9, fontWeight: 700,
                    padding: '2px 4px',
                    borderRadius: 2,
                    flexShrink: 0,
                  }}>{ext}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--sn-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--sn-text-muted)' }}>{formatBytes(file.size)}</div>
                  </div>
                  <button onClick={() => removeFile(i)} style={{ color: 'var(--sn-text-muted)', flexShrink: 0 }}>
                    <Icon name="close" size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {/* Text area */}
        <textarea
          ref={inputRef}
          className="sn-composer-input"
          placeholder={defaultPlaceholder}
          value={text}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              send()
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 'b') { e.preventDefault(); format('**', '**', 'bold text') }
            if ((e.ctrlKey || e.metaKey) && e.key === 'i') { e.preventDefault(); format('_', '_', 'italic text') }
            if ((e.ctrlKey || e.metaKey) && e.key === 'e') { e.preventDefault(); format('`', '`', 'code') }
          }}
          rows={1}
          disabled={uploading}
        />

        {/* Footer */}
        <div className="sn-composer-footer">
          <div className="sn-composer-left">
            <button
              className="sn-composer-tool"
              title="Attach file"
              onClick={() => fileInputRef.current?.click()}
            >
              <Icon name="paperclip" size={16} />
            </button>
            <button
              className="sn-composer-tool"
              title="Image"
              onClick={() => {
                if (fileInputRef.current) {
                  fileInputRef.current.accept = 'image/*'
                  fileInputRef.current.click()
                }
              }}
            >
              <Icon name="image" size={16} />
            </button>
            <button
              className={'sn-composer-tool' + (showEmojiPicker ? ' is-active' : '')}
              title="Emoji"
              onClick={() => setShowEmojiPicker(v => !v)}
            >
              <Icon name="emoji" size={16} />
            </button>
          </div>
          <button
            className={'sn-composer-send' + (canSend ? ' is-ready' : '')}
            onClick={send}
            disabled={!canSend}
          >
            {uploading
              ? <span style={{ fontSize: 12 }}>Sending…</span>
              : <><Icon name="send" size={14} color="currentColor" /><span>Send</span></>
            }
          </button>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: 'none' }}
        onChange={e => {
          handleFiles(e.target.files)
          e.target.value = ''
          if (fileInputRef.current) fileInputRef.current.accept = '*/*'
        }}
      />
    </div>
  )
}
