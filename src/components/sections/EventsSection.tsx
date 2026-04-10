import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { homeEventsSectionData } from '../../data/homeEventsSection'
import './eventsSection.css'

const GAP_PX = 24
const AUTO_MS = 5000

function MoreChevronIcon() {
  return (
    <span className="home-events__more-icon" aria-hidden>
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" fill="#e32d2d" />
        <path
          d="M10 7l5 5-5 5"
          stroke="#fff"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </span>
  )
}

function visibleCountForWidth(w: number): number {
  if (w >= 960) return 4
  if (w >= 600) return 2
  return 1
}

export function EventsSection() {
  const { sectionTitle, moreLabel, moreHref, items } = homeEventsSectionData

  const viewportRef = useRef<HTMLDivElement>(null)
  const dotsRef = useRef<HTMLDivElement>(null)
  const [viewportW, setViewportW] = useState(0)
  const [visible, setVisible] = useState(4)
  const [index, setIndex] = useState(0)

  const n = items.length
  const maxIndex = Math.max(0, n - visible)
  const cardW =
    viewportW > 0 ? (viewportW - (visible - 1) * GAP_PX) / visible : 0
  const stepPx = cardW + GAP_PX
  const translateX = index * stepPx

  const clampIndex = useCallback(
    (i: number, v: number) => {
      const m = Math.max(0, n - v)
      return Math.min(Math.max(0, i), m)
    },
    [n],
  )

  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const measure = () => {
      const w = el.getBoundingClientRect().width
      setViewportW(w)
      const v = visibleCountForWidth(w)
      setVisible(v)
      setIndex((prev) => clampIndex(prev, v))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [clampIndex])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return
    if (maxIndex <= 0) return
    const t = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1))
    }, AUTO_MS)
    return () => window.clearInterval(t)
  }, [maxIndex])

  const dotCount = maxIndex + 1

  useLayoutEffect(() => {
    const root = dotsRef.current
    if (!root) return
    root.querySelectorAll('button[role="tab"]').forEach((btn, i) => {
      btn.setAttribute('aria-selected', i === index ? 'true' : 'false')
    })
  }, [index, dotCount])

  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return
    el.style.setProperty('--events-translate', `${translateX}px`)
    if (cardW > 0) {
      el.style.setProperty('--events-card-w', `${cardW}px`)
    } else {
      el.style.removeProperty('--events-card-w')
    }
  }, [translateX, cardW])

  return (
    <section
      className="home-events"
      id="su-kien"
      aria-labelledby="home-events-heading"
      aria-roledescription="carousel"
    >
      <div className="home-events__shell">
        <header className="home-events__head">
          <h2 id="home-events-heading" className="home-events__heading">
            <span className="home-events__heading-line">{sectionTitle}</span>
          </h2>
          <a
            className="home-events__more"
            href={moreHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="home-events__more-text">{moreLabel}</span>
            <MoreChevronIcon />
          </a>
        </header>

        <p className="home-events__sr" aria-live="polite">
          Nhóm sự kiện {index + 1} trên {dotCount}
        </p>

        <div className="home-events__viewport" ref={viewportRef}>
          <div className="home-events__track">
            {items.map((ev) => {
              const t = ev.external ? '_blank' : undefined
              const r = ev.external ? 'noopener noreferrer' : undefined
              return (
                <article key={ev.id} className="home-events__card">
                  <a className="home-events__card-link" href={ev.href} target={t} rel={r}>
                    <span className="home-events__card-media">
                      <img
                        src={ev.imageSrc}
                        alt={ev.imageAlt}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="home-events__card-body">
                      <span className="home-events__card-title">{ev.title}</span>
                      <span className="home-events__card-date">Ngày {ev.date}</span>
                    </span>
                  </a>
                </article>
              )
            })}
          </div>
        </div>

        {dotCount > 1 ? (
          <div className="home-events__dots-wrap">
            <div
              ref={dotsRef}
              className="home-events__dots"
              role="tablist"
              aria-label="Chọn nhóm sự kiện"
            >
              {Array.from({ length: dotCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-label={`Nhóm ${i + 1} trên ${dotCount}`}
                  className={`home-events__dot${i === index ? ' home-events__dot--active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
