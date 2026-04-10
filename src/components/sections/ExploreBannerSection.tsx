import { useCallback, useState, type CSSProperties } from 'react'
import { homeExploreBannerData } from '../../data/homeExploreBanner'
import './exploreBannerSection.css'

function ChevronLeft() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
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

export function ExploreBannerSection() {
  const { title, tagline, links, slides } = homeExploreBannerData
  const n = slides.length
  const [index, setIndex] = useState(0)

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + n) % n)
  }, [n])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % n)
  }, [n])

  const single = n <= 1

  return (
    <section
      className="explore-banner"
      id="kham-pha-hoa-sen"
      role="region"
      aria-roledescription="carousel"
      aria-label="Khám phá Hoa Sen"
    >
      <p className="explore-banner__sr" aria-live="polite">
        Slide {index + 1} trên {n}
      </p>

      <div className="explore-banner__viewport">
        <div
          className="explore-banner__track"
          style={{
            transform: `translate3d(calc(-${index} * 100%), 0, 0)`,
          }}
        >
          {slides.map((slide) => {
            const src = slide.backgroundImageSrc?.trim()
            const hasImage = Boolean(src)
            const style: CSSProperties = hasImage
              ? { backgroundImage: `url(${src})` }
              : undefined

            return (
              <div
                key={slide.id}
                className={
                  'explore-banner__slide' +
                  (hasImage ? '' : ' explore-banner__slide--no-image')
                }
                style={style}
              >
                <div className="explore-banner__inner">
                  <h2 className="explore-banner__title">{title}</h2>
                  <p className="explore-banner__tagline">{tagline}</p>

                  <nav
                    className="explore-banner__nav"
                    aria-label="Liên kết khám phá"
                  >
                    {links.map((link, i) => (
                      <span key={link.id} className="explore-banner__nav-item">
                        {i > 0 ? (
                          <span className="explore-banner__sep" aria-hidden>
                            |
                          </span>
                        ) : null}
                        <a
                          className="explore-banner__nav-link"
                          href={link.href}
                          {...(link.external
                            ? {
                                target: '_blank',
                                rel: 'noopener noreferrer',
                              }
                            : {})}
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </nav>
                </div>
              </div>
            )
          })}
        </div>

        {!single ? (
          <>
            <button
              type="button"
              className="explore-banner__edge-btn explore-banner__edge-btn--prev"
              onClick={goPrev}
              aria-label="Slide trước"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="explore-banner__edge-btn explore-banner__edge-btn--next"
              onClick={goNext}
              aria-label="Slide sau"
            >
              <ChevronRight />
            </button>
          </>
        ) : null}
      </div>
    </section>
  )
}
