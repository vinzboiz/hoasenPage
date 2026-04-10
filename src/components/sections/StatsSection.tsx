import { homeStatsBannerItems } from '../../data/homeStatsBanner'
import { StatsBannerIconGraphic } from './StatsBannerIcons'
import './statsSection.css'

export function StatsSection() {
  const items = homeStatsBannerItems

  return (
    <section className="stats-banner" id="thong-ke" aria-label="Thống kê nổi bật">
      <div className="stats-banner__shell">
        <ul className="stats-banner__grid">
          {items.map((item) => (
            <li key={item.id} className="stats-banner__item">
              <div className="stats-banner__icon-wrap">
                {item.iconSrc ? (
                  <img
                    className="stats-banner__icon"
                    src={item.iconSrc}
                    alt={item.iconAlt ?? ''}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <StatsBannerIconGraphic variant={item.iconVariant} />
                )}
              </div>
              <p className="stats-banner__stat">{item.stat}</p>
              <p className="stats-banner__desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
