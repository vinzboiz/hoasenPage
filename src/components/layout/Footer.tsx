import { homeFooterData } from '../../data/homeFooter'
import '../../styles/footer.css'

function IconPhone() {
  return (
    <svg
      className="hsu-footer__hotline-icon"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1.3.5 2.7.7 4.2.7.7 0 1.2.5 1.2 1.2V21c0 .7-.5 1.2-1.2 1.2C9.4 22.2 1.8 14.6 1.8 5.2 1.8 4.5 2.3 4 3 4h3.5c.7 0 1.2.5 1.2 1.2 0 1.5.2 2.9.7 4.2.1.4 0 .9-.2 1.2L6.6 10.8z"
        fill="currentColor"
      />
    </svg>
  )
}

function IconArrowBullet() {
  return (
    <span className="hsu-footer__addr-mark" aria-hidden>
      &gt;
    </span>
  )
}

export function Footer() {
  const d = homeFooterData

  return (
    <footer className="hsu-footer" id="lien-he">
      <div className="hsu-footer__inner">
        <div className="hsu-footer__grid">
          <div className="hsu-footer__col hsu-footer__col--brand">
            <div className="hsu-footer__logo-row">
              <span className="hsu-footer__logo-mark" aria-hidden />
              <span className="hsu-footer__logo-text">{d.brandLine}</span>
            </div>
            <p className="hsu-footer__slogan">{d.slogan}</p>

            <ul className="hsu-footer__addresses">
              {d.campuses.map((c) => (
                <li key={c.id} className="hsu-footer__addr">
                  <IconArrowBullet />
                  <span>
                    <strong className="hsu-footer__addr-name">{c.name}</strong>{' '}
                    {c.address}
                  </span>
                </li>
              ))}
            </ul>

            <a
              className="hsu-footer__hotline"
              href={d.hotlineTelHrefs[0]}
            >
              <IconPhone />
              <span>
                {d.hotlineLabel}{' '}
                {d.hotlineNumbers.map((n, i) => (
                  <span key={n}>
                    {i > 0 ? ' - ' : null}
                    {n}
                  </span>
                ))}
              </span>
            </a>
          </div>

          <div className="hsu-footer__col hsu-footer__col--utils">
            <h2 className="hsu-footer__section-title">{d.utilityTitle}</h2>
            <div className="hsu-footer__utils-cols">
              <ul className="hsu-footer__link-list">
                {d.utilityLinksLeft.map((l) => (
                  <li key={l.id}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
              <ul className="hsu-footer__link-list">
                {d.utilityLinksRight.map((l) => (
                  <li key={l.id}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hsu-footer__col hsu-footer__col--social">
            <div className="hsu-footer__fb-card">
              <div className="hsu-footer__fb-head">
                <span className="hsu-footer__fb-avatar" aria-hidden />
                <div>
                  <p className="hsu-footer__fb-name">
                    {d.facebookCard.pageName}
                    <span className="hsu-footer__fb-verified" title="Đã xác minh">
                      ✓
                    </span>
                  </p>
                  <p className="hsu-footer__fb-followers">
                    {d.facebookCard.followerCount} người theo dõi
                  </p>
                </div>
              </div>
              <div className="hsu-footer__fb-actions">
                <button type="button" className="hsu-footer__fb-btn">
                  <span className="hsu-footer__fb-btn-icon" aria-hidden>
                    f
                  </span>
                  Theo dõi Trang
                </button>
                <button type="button" className="hsu-footer__fb-btn">
                  Chia sẻ
                </button>
              </div>
            </div>

            <div className="hsu-footer__stores">
              <a
                className="hsu-footer__store hsu-footer__store--apple"
                href={d.appStoreHref}
              >
                App Store
              </a>
              <a
                className="hsu-footer__store hsu-footer__store--google"
                href={d.googlePlayHref}
              >
                Google Play
              </a>
            </div>
          </div>
        </div>

        <div className="hsu-footer__bottom">
          <p className="hsu-footer__copy">
            Bản quyền thuộc về{' '}
            <a className="hsu-footer__copy-link" href="#lien-he">
              Trường Đại học Hoa Sen
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
