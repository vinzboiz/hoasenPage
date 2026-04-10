import { useCallback, useState } from 'react'
import { homeNewsSectionData } from '../../data/homeNewsSection'
import './newsSection.css'

function MoreArrowIcon() {
  return (
    <span className="home-news__more-icon" aria-hidden>
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#c8102e" />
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

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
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

export function NewsSection() {
  const { sectionTitle, moreLabel, moreHref, featuredSlides, sideList } =
    homeNewsSectionData
  const n = featuredSlides.length
  const [slide, setSlide] = useState(0)
  const featured = featuredSlides[slide]

  const goPrev = useCallback(() => {
    setSlide((i) => (i - 1 + n) % n)
  }, [n])

  const goNext = useCallback(() => {
    setSlide((i) => (i + 1) % n)
  }, [n])

  const featuredTarget = featured.external ? '_blank' : undefined
  const featuredRel = featured.external ? 'noopener noreferrer' : undefined

  return (
    <section className="home-news" id="tin-tuc" aria-labelledby="home-news-heading">
      <div className="home-news__shell">
        <div className="home-news__panel">
          <div className="home-news__grid">
            <div className="home-news__col home-news__col--featured">
              <header className="home-news__head">
                <h2 id="home-news-heading" className="home-news__heading">
                  <span className="home-news__heading-line">{sectionTitle}</span>
                </h2>
                <a
                  className="home-news__more"
                  href={moreHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="home-news__more-text">{moreLabel}</span>
                  <MoreArrowIcon />
                </a>
              </header>

              <p className="home-news__sr" aria-live="polite">
                Tin {slide + 1} trên {n}
              </p>
              <div className="home-news__featured">
                <div className="home-news__media-wrap">
                  {n > 1 ? (
                    <button
                      type="button"
                      className="home-news__nav home-news__nav--prev"
                      onClick={goPrev}
                      aria-label="Tin nổi bật trước"
                    >
                      <ChevronLeft />
                    </button>
                  ) : null}
                  {n > 1 ? (
                    <button
                      type="button"
                      className="home-news__nav home-news__nav--next"
                      onClick={goNext}
                      aria-label="Tin nổi bật sau"
                    >
                      <ChevronRight />
                    </button>
                  ) : null}
                  <a
                    className="home-news__featured-media"
                    href={featured.href}
                    target={featuredTarget}
                    rel={featuredRel}
                  >
                    <img
                      key={slide}
                      src={featured.imageSrc}
                      alt={featured.imageAlt}
                      width={535}
                      height={314}
                      loading={slide === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </a>
                </div>
                <h3 className="home-news__featured-title">
                  <a
                    href={featured.href}
                    target={featuredTarget}
                    rel={featuredRel}
                  >
                    {featured.title}
                  </a>
                </h3>
                <p className="home-news__featured-excerpt">{featured.excerpt}</p>
              </div>
            </div>

            <div className="home-news__col home-news__col--side">
              <ul className="home-news__side">
                {sideList.map((item) => {
                  const t = item.external ? '_blank' : undefined
                  const r = item.external ? 'noopener noreferrer' : undefined
                  return (
                    <li key={item.id} className="home-news__side-item">
                      <a
                        className="home-news__side-link"
                        href={item.href}
                        target={t}
                        rel={r}
                      >
                        <span className="home-news__side-thumb">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            width={200}
                            height={120}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <span className="home-news__side-body">
                          <span className="home-news__side-cat">
                            {item.category}
                          </span>
                          <span className="home-news__side-title">
                            {item.title}
                          </span>
                          {item.excerpt ? (
                            <span className="home-news__side-excerpt">
                              {item.excerpt}
                            </span>
                          ) : null}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
