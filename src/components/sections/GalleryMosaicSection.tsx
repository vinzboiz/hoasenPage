import { homeGalleryMosaicData } from '../../data/homeGalleryMosaic'
import type { GalleryMosaicSlot } from '../../data/homeGalleryMosaic'
import './galleryMosaicSection.css'

const SLOT_CLASS: Record<GalleryMosaicSlot, string> = {
  topLeft: 'gallery-mosaic__cell--top-left',
  topCenter: 'gallery-mosaic__cell--top-center',
  topRight: 'gallery-mosaic__cell--top-right',
  tallLeft: 'gallery-mosaic__cell--tall-left',
  midTop: 'gallery-mosaic__cell--mid-top',
  midBottom: 'gallery-mosaic__cell--mid-bottom',
  rightTop: 'gallery-mosaic__cell--right-top',
  rightMid: 'gallery-mosaic__cell--right-mid',
  rightBottom: 'gallery-mosaic__cell--right-bottom',
}

export function GalleryMosaicSection() {
  const { sectionTitle, items } = homeGalleryMosaicData
  const headingId = 'gallery-mosaic-heading'

  return (
    <section
      className="gallery-mosaic"
      id="thu-vien-anh"
      aria-labelledby={sectionTitle ? headingId : undefined}
      aria-label={sectionTitle ? undefined : 'Thư viện ảnh'}
    >
      <div className="gallery-mosaic__shell">
        {sectionTitle ? (
          <h2 id={headingId} className="gallery-mosaic__title">
            {sectionTitle}
          </h2>
        ) : null}

        <div className="gallery-mosaic__grid">
          {items.map((item) => (
            <figure
              key={item.id}
              className={`gallery-mosaic__cell ${SLOT_CLASS[item.slot]}`}
            >
              <img
                className="gallery-mosaic__img"
                src={item.imageSrc}
                alt={item.imageAlt}
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
