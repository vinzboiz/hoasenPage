import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { heroBannerSlides } from '../../data/heroBannerSlides'

const AUTO_MS = 6000

export function Hero() {
  const [index, setIndex] = useState(0)
  const dotsRef = useRef<HTMLDivElement>(null)
  const n = heroBannerSlides.length

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % n)
    }, AUTO_MS)
    return () => window.clearInterval(t)
  }, [n])

  useLayoutEffect(() => {
    const root = dotsRef.current
    if (!root) return
    root.querySelectorAll('button[role="tab"]').forEach((btn, i) => {
      btn.setAttribute('aria-selected', i === index ? 'true' : 'false')
    })
  }, [index])

  return (
    <section
      className="hero-slider"
      id="ve-hsu"
      role="region"
      aria-roledescription="carousel"
      aria-label="Banner trang chủ"
      style={
        {
          '--hero-slide-count': n,
          '--hero-slide-index': index,
        } as CSSProperties
      }
    >
      <p className="hero-slider__sr" aria-live="polite">
        Slide {index + 1} trên {n}
      </p>

      <div className="hero-slider__viewport">
        <div className="hero-slider__track">
          {heroBannerSlides.map((slide, i) => (
            <div key={slide.id} className="hero-slider__slide">
              <a
                className="hero-slider__link"
                href={slide.href}
                target={slide.openInNewTab ? '_blank' : undefined}
                rel={slide.openInNewTab ? 'noopener noreferrer' : undefined}
                aria-label={`${slide.alt} — mở trang liên quan`}
                tabIndex={i === index ? 0 : -1}
              >
                <img
                  className="hero-slider__img"
                  src={slide.imageSrc}
                  alt={slide.alt}
                  width={1920}
                  height={640}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-slider__dots-wrap">
        <div
          ref={dotsRef}
          className="hero-slider__dots"
          role="tablist"
          aria-label="Chọn slide banner"
        >
          {heroBannerSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-label={`Slide ${i + 1} trên ${n}`}
              className={`hero-slider__dot${i === index ? ' hero-slider__dot--active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setIndex(i)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
