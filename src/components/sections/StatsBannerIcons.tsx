import type { StatsBannerIconVariant } from '../../data/homeStatsBanner'

const ICON_COLOR = '#0056b3'

type Props = {
  variant: StatsBannerIconVariant
}

/** Silhouette xanh trên nền trắng — khớp banner thống kê HSU */
export function StatsBannerIconGraphic({ variant }: Props) {
  switch (variant) {
    case 'desk':
      return (
        <svg viewBox="0 0 48 48" width={40} height={40} aria-hidden>
          <rect x="10" y="8" width="28" height="20" rx="2" fill={ICON_COLOR} opacity={0.9} />
          <rect x="12" y="11" width="24" height="14" rx="1" fill="#fff" opacity={0.35} />
          <rect x="6" y="30" width="36" height="5" rx="1.5" fill={ICON_COLOR} />
          <circle cx="24" cy="40" r="5" fill={ICON_COLOR} />
          <ellipse cx="24" cy="36" rx="7" ry="5" fill={ICON_COLOR} />
        </svg>
      )
    case 'group':
      return (
        <svg viewBox="0 0 48 48" width={40} height={40} aria-hidden>
          <circle cx="16" cy="18" r="5" fill={ICON_COLOR} />
          <circle cx="24" cy="14" r="6" fill={ICON_COLOR} />
          <circle cx="32" cy="18" r="5" fill={ICON_COLOR} />
          <ellipse cx="16" cy="30" rx="7" ry="9" fill={ICON_COLOR} />
          <ellipse cx="24" cy="28" rx="9" ry="11" fill={ICON_COLOR} />
          <ellipse cx="32" cy="30" rx="7" ry="9" fill={ICON_COLOR} />
        </svg>
      )
    case 'thumbs':
      return (
        <svg viewBox="0 0 48 48" width={40} height={40} aria-hidden>
          <path
            fill={ICON_COLOR}
            d="M18 10v14h-4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h4V10h-2zm6-2c-1.7 0-3 1.3-3 3v8h-2v18h12c2.2 0 4-1.8 4-4V24c0-1.1-.4-2.2-1.2-3l-4-4V11c0-1.7-1.3-3-3-3z"
          />
        </svg>
      )
  }
}
