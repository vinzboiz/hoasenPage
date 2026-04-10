import { homeAccreditationSectionData } from '../../data/homeAccreditationSection'
import './accreditationSection.css'

export function AccreditationSection() {
  const { sectionTitle, columns } = homeAccreditationSectionData

  return (
    <section className="accreditation" id="kiem-dinh" aria-labelledby="accreditation-heading">
      <div className="accreditation__shell">
        <h2 id="accreditation-heading" className="accreditation__title">
          {sectionTitle}
        </h2>

        <div className="accreditation__grid">
          {columns.map((col) => (
            <article key={col.id} className="accreditation__card">
              <div className="accreditation__media">
                <img
                  className="accreditation__img"
                  src={col.imageSrc}
                  alt={col.imageAlt}
                  width={900}
                  height={520}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
