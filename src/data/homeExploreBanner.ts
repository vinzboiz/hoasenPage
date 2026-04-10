/**
 * Banner "Khám phá Hoa Sen" — đặt URL ảnh nền tại `backgroundImageSrc` (từng slide).
 * Để trống hoặc bỏ qua: chỉ hiển thị lớp phủ màu (gradient).
 */

export type ExploreBannerLink = {
  id: string
  label: string
  href: string
  external?: boolean
}

export type ExploreBannerSlide = {
  id: string
  /** Đường dẫn ảnh nền; để `undefined` / chuỗi rỗng khi chưa có ảnh */
  backgroundImageSrc?: string
}

export type HomeExploreBannerData = {
  title: string
  tagline: string
  links: ExploreBannerLink[]
  slides: ExploreBannerSlide[]
}

export const homeExploreBannerData: HomeExploreBannerData = {
  title: 'Khám phá Hoa Sen',
  tagline: 'Tôn trọng sự khác biệt',
  links: [
    {
      id: 'explore-l1',
      label: 'HSU STUDENT LIFE',
      href: '#',
    },
    {
      id: 'explore-l2',
      label: 'HOA SEN GO GLOBAL',
      href: '#',
    },
    {
      id: 'explore-l3',
      label: 'TÀI NĂNG HOA SEN',
      href: '#',
    },
  ],
  slides: [
    {
      id: 'explore-s1',
      backgroundImageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/465012361_958910992929835_3670228837450314097_n.jpg',
    },
  ],
}
