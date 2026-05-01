import React, { useState, useEffect, useRef } from 'react'

const CATEGORIES: { label: string; emojis: string[] }[] = [
  {
    label: '😊 Smileys',
    emojis: ['😀','😁','😂','🤣','😊','😇','🙂','😉','😍','🥰','😘','😜','🤔','😐','😑','😶','🙄','😏','😒','😞','😟','😢','😭','😤','😠','😡','🤯','😳','😱','😨','😰','😥','😓','🙃','😬','😴','🥱'],
  },
  {
    label: '👋 People',
    emojis: ['👍','👎','👏','🙌','🤝','👊','✊','🤜','🤛','✌️','🤞','👌','🤌','🤏','🤙','💪','🦾','🫶','❤️','🧡','💛','💚','💙','💜','🖤','🤍','💔','💯'],
  },
  {
    label: '🌿 Nature',
    emojis: ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐸','🐔','🐧','🦆','🦉','🦋','🌸','🌺','🌻','🌹','🌿','🍀','🍁','🌊','☀️','🌙','⭐','🌈','❄️','🔥','💧','🌍'],
  },
  {
    label: '🍕 Food',
    emojis: ['🍎','🍊','🍋','🍇','🍓','🍔','🍟','🍕','🌮','🌯','🥗','🍜','🍣','🍩','🎂','🍰','☕','🍵','🧃','🥤','🍺','🥂','🍾'],
  },
  {
    label: '⚽ Activities',
    emojis: ['⚽','🏀','🏈','⚾','🎾','🏐','🎱','🏓','🎮','🎯','🎲','♟️','🎭','🎨','🎬','🎤','🎸','🎹','🚀','✈️','🚗','🚲','⛵','🏆','🥇','🎉','🎊','🪅'],
  },
  {
    label: '💡 Objects',
    emojis: ['💻','📱','⌨️','🖥️','🖨️','📷','📸','📹','📞','☎️','📡','🔋','💡','🔦','🕯️','📚','📖','✏️','📝','📌','📎','🔑','🔒','🔓','🔧','🔨','⚙️','🧰','💊','🩺','🚑'],
  },
  {
    label: '💬 Symbols',
    emojis: ['✅','❌','⭕','❗','❓','💬','💭','🗯️','🔔','🔕','📢','📣','🚫','⚠️','☑️','🆗','🆙','🆒','🆕','🆓','🔝','⬆️','⬇️','➡️','⬅️','🔄','🔃','🔀','🔁','🔂'],
  },
]

interface Props {
  onSelect: (emoji: string) => void
  onClose: () => void
}

export default function EmojiPicker({ onSelect, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', keyHandler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', keyHandler)
    }
  }, [onClose])

  const filteredCategories = query
    ? [{ label: 'Results', emojis: CATEGORIES.flatMap(c => c.emojis).filter(e => e.includes(query)) }]
    : CATEGORIES

  return (
    <div ref={ref} style={{
      position: 'absolute',
      bottom: '100%',
      left: 0,
      marginBottom: 6,
      width: 320,
      background: 'var(--sn-surface-raised)',
      border: '1px solid var(--sn-border)',
      borderRadius: 'var(--sn-radius-lg)',
      boxShadow: 'var(--sn-shadow-lg)',
      zIndex: 50,
      overflow: 'hidden',
    }}>
      {/* Search */}
      <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--sn-border)' }}>
        <input
          autoFocus
          placeholder="Search emoji…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{
            width: '100%',
            background: 'var(--sn-surface-sunken)',
            border: '1px solid var(--sn-border)',
            borderRadius: 'var(--sn-radius-sm)',
            padding: '5px 10px',
            fontSize: 13,
            color: 'var(--sn-text-primary)',
          }}
        />
      </div>

      {/* Category tabs */}
      {!query && (
        <div style={{
          display: 'flex',
          gap: 2,
          padding: '4px 8px',
          borderBottom: '1px solid var(--sn-border)',
          overflowX: 'auto',
        }}>
          {CATEGORIES.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(i)}
              style={{
                padding: '4px 6px',
                borderRadius: 'var(--sn-radius-sm)',
                fontSize: 16,
                background: activeCategory === i ? 'var(--sn-selected)' : 'transparent',
                flexShrink: 0,
              }}
              title={c.label}
            >
              {c.emojis[0]}
            </button>
          ))}
        </div>
      )}

      {/* Emoji grid */}
      <div style={{ padding: '8px', maxHeight: 220, overflowY: 'auto' }}>
        {filteredCategories
          .filter((_, i) => query || i === activeCategory)
          .map((cat, ci) => (
            <div key={ci}>
              {query && <div style={{ fontSize: 11, color: 'var(--sn-text-muted)', marginBottom: 4, fontWeight: 600 }}>{cat.emojis.length} results</div>}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                {cat.emojis.map((emoji, i) => (
                  <button
                    key={i}
                    onClick={() => { onSelect(emoji); onClose() }}
                    style={{
                      width: 34, height: 34,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 20,
                      borderRadius: 'var(--sn-radius-sm)',
                      transition: 'background 0.08s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--sn-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          ))}
        {query && filteredCategories[0]?.emojis.length === 0 && (
          <div style={{ textAlign: 'center', padding: 16, color: 'var(--sn-text-muted)', fontSize: 13 }}>
            No results
          </div>
        )}
      </div>
    </div>
  )
}
