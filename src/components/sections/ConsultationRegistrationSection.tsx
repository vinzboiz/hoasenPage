import { useState, type CSSProperties, type FormEvent } from 'react'
import { homeConsultationFormData } from '../../data/homeConsultationForm'
import './consultationRegistrationSection.css'

function SubmitArrowIcon() {
  return (
    <svg
      className="consult-reg__submit-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 12h12m0 0l-5-5m5 5l-5 5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ConsultationRegistrationSection() {
  const d = homeConsultationFormData
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const src = d.leftBackgroundImageSrc?.trim()
  const buildingSvg = d.leftBuildingSvgSrc?.trim()
  const hasImage = Boolean(src)
  const hasSvg = Boolean(buildingSvg)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sent')
  }

  const visualStyle: CSSProperties | undefined = hasImage
    ? {
        backgroundImage: `url(${src})`,
      }
    : undefined

  return (
    <section className="consult-reg" id="tuyen-sinh" aria-labelledby="consult-reg-heading">
      <div className="consult-reg__grid">
        <div
          className={
            'consult-reg__visual' +
            (hasImage ? '' : ' consult-reg__visual--no-image') +
            (hasSvg ? ' consult-reg__visual--has-svg' : '')
          }
          style={visualStyle}
          aria-hidden
        >
          {hasSvg ? (
            <img
              className="consult-reg__visual-building"
              src={buildingSvg}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ) : null}
        </div>

        <div className="consult-reg__panel">
          <header className="consult-reg__head">
            <p className="consult-reg__kicker">{d.headlineKicker}</p>
            <h2 id="consult-reg-heading" className="consult-reg__title">
              {d.headlineTitle}
            </h2>
          </header>

          <form className="consult-reg__form" onSubmit={handleSubmit}>
            <div className="consult-reg__field">
              <label className="consult-reg__label" htmlFor="consult-name">
                {d.labels.fullName}
              </label>
              <input
                id="consult-name"
                className="consult-reg__input"
                name="fullName"
                type="text"
                required
                autoComplete="name"
              />
            </div>

            <div className="consult-reg__field">
              <label className="consult-reg__label" htmlFor="consult-phone">
                {d.labels.phone}
              </label>
              <input
                id="consult-phone"
                className="consult-reg__input"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
              />
            </div>

            <div className="consult-reg__field">
              <label className="consult-reg__label" htmlFor="consult-major">
                {d.labels.major}
              </label>
              <select
                id="consult-major"
                className="consult-reg__select"
                name="major"
                defaultValue=""
              >
                {d.majorOptions.map((opt, i) => (
                  <option
                    key={`major-${i}-${opt.value}`}
                    value={opt.value}
                    disabled={opt.value === ''}
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="consult-reg__field">
              <label className="consult-reg__label" htmlFor="consult-province">
                {d.labels.province}
              </label>
              <select
                id="consult-province"
                className="consult-reg__select"
                name="province"
                defaultValue=""
              >
                {d.provinceOptions.map((opt, i) => (
                  <option
                    key={`prov-${i}-${opt.value}`}
                    value={opt.value}
                    disabled={opt.value === ''}
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="consult-reg__field">
              <label className="consult-reg__label" htmlFor="consult-school">
                {d.labels.highSchool}
              </label>
              <select
                id="consult-school"
                className="consult-reg__select"
                name="highSchool"
                defaultValue=""
              >
                {d.highSchoolOptions.map((opt, i) => (
                  <option
                    key={`school-${i}-${opt.value}`}
                    value={opt.value}
                    disabled={opt.value === ''}
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {status === 'sent' ? (
              <p className="consult-reg__status" role="status">
                Cảm ơn bạn — chúng tôi đã nhận thông tin và sẽ liên hệ sớm.
              </p>
            ) : (
              <button type="submit" className="consult-reg__submit">
                <SubmitArrowIcon />
                {d.submitLabel}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
