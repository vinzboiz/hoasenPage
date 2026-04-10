import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { homePartnershipSectionData } from '../../data/homePartnershipSection'
import './partnershipSection.css'

const GAP_PX = 20
const AUTO_MS = 5000
const DESKTOP_VISIBLE = 5

function visibleCountForWidth(w: number): number {
  if (w >= 960) return DESKTOP_VISIBLE
  if (w >= 640) return 3
  if (w >= 420) return 2
  return 1
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PartnershipSection() {
  const { sectionTitle, stats, logos } = homePartnershipSectionData

  const viewportRef = useRef<HTMLDivElement>(null)
  const dotsRef = useRef<HTMLDivElement>(null)
  const [viewportW, setViewportW] = useState(0)
  const [visible, setVisible] = useState(DESKTOP_VISIBLE)
  const [index, setIndex] = useState(0)

  const n = logos.length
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
    el.style.setProperty('--partners-translate', `${translateX}px`)
    if (cardW > 0) {
      el.style.setProperty('--partners-card-w', `${cardW}px`)
    } else {
      el.style.removeProperty('--partners-card-w')
    }
  }, [translateX, cardW])

  const goPrev = () => {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1))
  }

  const goNext = () => {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1))
  }

  return (
    <section
      className="partnership"
      id="hop-tac"
      aria-labelledby="partnership-heading"
      aria-roledescription="carousel"
      aria-label="Đối tác"
    >
      <div className="partnership__shell">
        <h2 id="partnership-heading" className="partnership__title">
          {sectionTitle}
        </h2>

        <ul className="partnership__stats">
          {stats.map((s) => (
            <li key={s.id} className="partnership__stat">
              <span className="partnership__stat-value">{s.value}</span>
              <span className="partnership__stat-label">{s.label}</span>
            </li>
          ))}
        </ul>

        <p className="partnership__sr" aria-live="polite">
          Nhóm logo {index + 1} trên {dotCount}
        </p>

        <div className="partnership__carousel-row">
          <button
            type="button"
            className="partnership__nav partnership__nav--prev"
            onClick={goPrev}
            aria-label="Xem nhóm đối tác trước"
          >
            <ChevronLeft />
          </button>

          <div className="partnership__viewport" ref={viewportRef}>
            <div className="partnership__track">
              {logos.map((logo) => {
                const t = logo.external ? '_blank' : undefined
                const r = logo.external ? 'noopener noreferrer' : undefined
                const inner = (
                  <span className="partnership__logo-frame">
                    <img
                      src={logo.imageSrc}
                      alt={logo.imageAlt}
                      width={200}
                      height={90}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                )
                return (
                  <div key={logo.id} className="partnership__slide">
                    {logo.href ? (
                      <a
                        className="partnership__logo-link"
                        href={logo.href}
                        target={t}
                        rel={r}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="partnership__logo-link partnership__logo-link--static">{inner}</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <button
            type="button"
            className="partnership__nav partnership__nav--next"
            onClick={goNext}
            aria-label="Xem nhóm đối tác tiếp theo"
          >
            <ChevronRight />
          </button>
        </div>

        {dotCount > 1 ? (
          <div className="partnership__dots-wrap">
            <div
              ref={dotsRef}
              className="partnership__dots"
              role="tablist"
              aria-label="Chọn nhóm logo đối tác"
            >
              {Array.from({ length: dotCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-label={`Nhóm ${i + 1} trên ${dotCount}`}
                  className={`partnership__dot${i === index ? ' partnership__dot--active' : ''}`}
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
