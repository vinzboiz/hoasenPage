import {
  PROGRAMS_CAROUSEL_LABEL_ICON_SRC,
  programsCarouselItems,
} from '../../data/homeProgramsCarousel'
import './programsCarouselSection.css'

export function ProgramsCarouselSection() {
  const items = programsCarouselItems
  const labelIconSrc = PROGRAMS_CAROUSEL_LABEL_ICON_SRC

  return (
    <section
      className="programs-carousel"
      id="dao-tao-carousel"
      aria-label="Chương trình đào tạo"
    >
      <div className="programs-carousel__shell">
        <div className="programs-carousel__grid">
          {items.map((item) => {
            const t = item.external ? '_blank' : undefined
            const r = item.external ? 'noopener noreferrer' : undefined
            return (
              <article key={item.id} className="programs-carousel__card">
                <a className="programs-carousel__card-link" href={item.href} target={t} rel={r}>
                  <div className="programs-carousel__media">
                    <div className="programs-carousel__media-crop">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        width={200}
                        height={128}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="programs-carousel__label">
                      <img
                        className="programs-carousel__label-icon"
                        src={labelIconSrc}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="programs-carousel__label-text">{item.title}</span>
                    </div>
                  </div>
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
