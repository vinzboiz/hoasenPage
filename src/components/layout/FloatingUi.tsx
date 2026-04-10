import { useCallback, useEffect, useState } from 'react'
import { homeFooterData } from '../../data/homeFooter'
import '../../styles/floatingUi.css'

/** Chuỗi path SVG tách riêng để tránh JSX parse nhầm (vd. `0 01`, `</`) */
const PATH_CHAT_BUBBLE =
  'M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5h-4.2L9 21v-5H6.5A2.5 2.5 0 014 13.5v-8z'

const PATH_YOUTUBE =
  'M23.5 3.2c0-1.7-1.4-3-3.1-3H3.6C1.9.2.5 1.5.5 3.2v11.6c0 1.7 1.4 3 3.1 3h16.8c1.7 0 3.1-1.4 3.1-3V3.2zM10 12.5V5.5l6 3.5-6 3.5z'

function IconChevronUp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 15l6-6 6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconChat() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d={PATH_CHAT_BUBBLE} fill="#ffffff" />
      <circle cx="9" cy="10" r="1.1" fill="#1877f2" />
      <circle cx="12" cy="10" r="1.1" fill="#1877f2" />
      <circle cx="15" cy="10" r="1.1" fill="#1877f2" />
    </svg>
  )
}

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SocialIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'facebook':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#1877f2"
            d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
          />
        </svg>
      )
    case 'youtube':
      return (
        <svg width="24" height="18" viewBox="0 0 24 18" aria-hidden>
          <path fill="#ff0000" d={PATH_YOUTUBE} />
        </svg>
      )
    case 'tiktok':
      return (
        <svg width="20" height="22" viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#000"
            d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"
          />
        </svg>
      )
    case 'zalo':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
          <rect width="24" height="24" rx="5" fill="#0068ff" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#fff"
            fontSize="11"
            fontWeight="700"
            fontFamily="system-ui,sans-serif"
          >
            Z
          </text>
        </svg>
      )
    default:
      return null
  }
}

export function FloatingUi() {
  const d = homeFooterData
  const [railOpen, setRailOpen] = useState(true)
  const [chatOpen, setChatOpen] = useState(false)

  const goTop = useCallback(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }, [])

  useEffect(() => {
    if (!chatOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chatOpen])

  return (
    <>
      <div className="float-social" aria-label="Mạng xã hội">
        {railOpen ? (
          <div className="float-social__panel">
            <button
              type="button"
              className="float-social__toggle"
              onClick={() => setRailOpen(false)}
              aria-label="Thu gọn thanh mạng xã hội"
            >
              <span aria-hidden>&lt;</span>
            </button>
            <ul className="float-social__list">
              {d.socialLinks.map((s) => (
                <li key={s.id}>
                  <a
                    className="float-social__link"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <SocialIcon kind={s.kind} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <button
            type="button"
            className="float-social__peek"
            onClick={() => setRailOpen(true)}
            aria-label="Mở thanh mạng xã hội"
          >
            <span aria-hidden>&gt;</span>
          </button>
        )}
      </div>

      <div className="float-dock">
        <button
          type="button"
          className="float-dock__top"
          onClick={goTop}
          aria-label="Lên đầu trang"
        >
          <IconChevronUp />
        </button>
        <button
          type="button"
          className="float-dock__chat"
          onClick={() => setChatOpen((v) => !v)}
          aria-label={chatOpen ? 'Đóng cửa sổ trò chuyện' : 'Mở trò chuyện'}
          aria-expanded={chatOpen}
        >
          <IconChat />
        </button>
      </div>

      {chatOpen ? (
        <div
          className="chat-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chat-panel-title"
        >
          <div className="chat-panel__header">
            <div className="chat-panel__brand">
              <span className="chat-panel__logo" aria-hidden />
              <div>
                <p id="chat-panel-title" className="chat-panel__title">
                  {d.chatWidget.title}
                </p>
                <p className="chat-panel__subtitle">{d.chatWidget.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              className="chat-panel__close"
              onClick={() => setChatOpen(false)}
              aria-label="Đóng"
            >
              <IconClose />
            </button>
          </div>
          <div className="chat-panel__body">
            <p className="chat-panel__intro">{d.chatWidget.intro}</p>
            <form
              className="chat-panel__form"
              onSubmit={(e) => e.preventDefault()}
            >
              {d.chatWidget.fields.map((f) => (
                <label key={f.id} className="chat-panel__field">
                  <span className="chat-panel__label">
                    {f.label}
                    {f.required ? (
                      <span className="chat-panel__req"> *</span>
                    ) : null}
                  </span>
                  <input
                    className="chat-panel__input"
                    name={f.id}
                    type="text"
                    autoComplete="off"
                  />
                </label>
              ))}
              <button type="submit" className="chat-panel__submit">
                {d.chatWidget.submitLabel}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  )
}
