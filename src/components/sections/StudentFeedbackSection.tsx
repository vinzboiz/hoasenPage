import { useCallback, useId, useState } from 'react'
import { homeStudentFeedbackSectionData } from '../../data/homeStudentFeedbackSection'
import './studentFeedbackSection.css'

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

function QuoteMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 52"
      fill="currentColor"
      aria-hidden
    >
      <path d="M18 52c-6.5 0-12-2.2-16.5-6.5C-2 41.2-4 35.5-4 28c0-9 2.8-16.5 8.5-22.5C10.5-.5 18.5-4 28-4c2.8 0 5.3.3 7.5 1L32 14c-4.5 0-8 1.2-10.5 3.5-2.5 2.3-3.8 5.5-3.8 9.5 0 1.5.3 2.8.8 4 3-1.2 6.2-1.8 9.8-1.8 5.2 0 9.3 1.7 12.2 5 3 3.3 4.5 7.5 4.5 12.5 0 6-2.2 11-6.5 15C44.7 49.8 39 52 32 52H18zm36 0c-6.5 0-12-2.2-16.5-6.5-4.5-4.3-6.8-10-6.8-17.5 0-9 2.8-16.5 8.5-22.5C44.5-.5 52.5-4 62-4c2.8 0 5.3.3 7.5 1L66 14c-4.5 0-8 1.2-10.5 3.5-2.5 2.3-3.8 5.5-3.8 9.5 0 1.5.3 2.8.8 4 3-1.2 6.2-1.8 9.8-1.8 5.2 0 9.3 1.7 12.2 5 3 3.3 4.5 7.5 4.5 12.5 0 6-2.2 11-6.5 15C80.7 49.8 75 52 68 52H54z" />
    </svg>
  )
}

export function StudentFeedbackSection() {
  const { items } = homeStudentFeedbackSectionData
  const liveId = useId()
  const n = items.length

  const [index, setIndex] = useState(0)

  const current = items[index]

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + n) % n)
  }, [n])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % n)
  }, [n])

  return (
    <section
      className="feedback"
      id="phan-hoi-sinh-vien"
      aria-label="Phản hồi sinh viên"
    >
      <div className="feedback__shell">
        <div className="feedback__layout">
          <div className="feedback__card-wrap">
            <article
              className="feedback__card"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${n}`}
            >
              <QuoteMarkIcon className="feedback__quote-icon" />

              <blockquote
                className="feedback__quote"
                id={liveId}
                aria-live="polite"
              >
                <span className="feedback__panel" key={current.id}>
                  {current.quote}
                </span>
              </blockquote>

              <hr className="feedback__rule" />

              <div key={`meta-${current.id}`} className="feedback__panel">
                <p className="feedback__name">{current.name}</p>
                <p className="feedback__meta">{current.major}</p>
                {current.program ? (
                  <p className="feedback__meta">{current.program}</p>
                ) : null}
                {current.detailLines?.map((line) => (
                  <p key={line} className="feedback__meta">
                    {line}
                  </p>
                ))}
              </div>
            </article>
          </div>

          <div className="feedback__visual-block">
            <button
              type="button"
              className="feedback__nav-btn feedback__nav-btn--prev"
              onClick={goPrev}
              aria-label="Phản hồi trước"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="feedback__nav-btn feedback__nav-btn--next"
              onClick={goNext}
              aria-label="Phản hồi sau"
            >
              <ChevronRight />
            </button>
            <div className="feedback__visual">
              <div className="feedback__photo-main feedback__panel" key={current.id}>
                <img
                  src={current.imagePrimary}
                  alt={current.imagePrimaryAlt}
                  width={270}
                  height={265}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="feedback__photo-secondary feedback__panel"
                key={`${current.id}-sec`}
              >
                <img
                  src={current.imageSecondary}
                  alt={current.imageSecondaryAlt}
                  width={230}
                  height={225}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
