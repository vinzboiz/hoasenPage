/**
 * Banner thống kê — icon: `iconVariant` (SVG trong UI) hoặc ghi đè `iconSrc` + `iconAlt`.
 */

export type StatsBannerIconVariant = 'desk' | 'group' | 'thumbs'

export type HomeStatsBannerItem = {
  id: string
  stat: string
  description: string
  /** Icon vector mặc định — khớp mockup HSU */
  iconVariant: StatsBannerIconVariant
  /** Tuỳ chọn: ảnh PNG thay thế */
  iconSrc?: string
  iconAlt?: string
}

export const homeStatsBannerItems: HomeStatsBannerItem[] = [
  {
    id: 'sb-1',
    stat: '20 ngành',
    description:
      'Được công nhận đạt chuẩn bởi các tổ chức kiểm định uy tín trên thế giới',
    iconVariant: 'desk',
  },
  {
    id: 'sb-2',
    stat: '96 %',
    description: 'Sinh viên có việc làm trước khi ra trường',
    iconVariant: 'group',
  },
  {
    id: 'sb-3',
    stat: '80 %',
    description: 'Sinh viên làm việc đúng ngành đào tạo',
    iconVariant: 'thumbs',
  },
  {
    id: 'sb-4',
    stat: '21 %',
    description:
      'Sinh viên làm việc tại doanh nghiệp quốc tế và có yếu tố nước ngoài',
    iconVariant: 'group',
  },
]
