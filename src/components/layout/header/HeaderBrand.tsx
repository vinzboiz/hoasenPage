import { SITE_HOME_VI } from '../../../constants/headerMenu'

const LOGO_HSU =
  'https://www.hoasen.edu.vn/wp-content/uploads/2025/01/HSU.png'

/** Logo cho header nền xanh khi cuộn */
const LOGO_WHITE =
  'https://www.hoasen.edu.vn/wp-content/uploads/2025/01/Logo-White.png'

type HeaderBrandProps = {
  /** true = đang cuộn, dùng logo trắng */
  useScrolledLogo?: boolean
}

export function HeaderBrand({ useScrolledLogo = false }: HeaderBrandProps) {
  const src = useScrolledLogo ? LOGO_WHITE : LOGO_HSU

  return (
    <a className="vc-brand" href={SITE_HOME_VI}>
      <img
        className="vc-brand__img"
        src={src}
        alt="Đại học Hoa Sen — Tôn trọng sự khác biệt"
        width={280}
        height={80}
        loading="eager"
        decoding="async"
      />
    </a>
  )
}
