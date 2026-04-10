/**
 * Dữ liệu banner hero: 10 slide — mỗi slide một ảnh + một trang đích (href).
 * Slide 1: ảnh chính thức HSU. Các slide 2–10: ảnh mẫu (picsum) — thay imageSrc bằng URL ảnh trên WP của trường khi có.
 */

export type HeroBannerSlide = {
  id: string
  imageSrc: string
  href: string
  alt: string
  openInNewTab?: boolean
}

export const heroBannerSlides: HeroBannerSlide[] = [
  {
    id: 'slide-01',
    imageSrc:
      'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/1600x595-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/tuyensinh/',
    alt: 'Banner tuyển sinh — 2K8 Tâm lý học',
    openInNewTab: true,
  },
  {
    id: 'slide-02',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-TamLyHoc-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/dao-tao/',
    alt: 'Banner chương trình đào tạo',
    openInNewTab: true,
  },
  {
    id: 'slide-03',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-QTNL-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/ve-hsu/',
    alt: 'Banner giới thiệu HSU',
    openInNewTab: true,
  },
  {
    id: 'slide-04',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-QTDVDLLH-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/lien-he/',
    alt: 'Banner liên hệ',
    openInNewTab: true,
  },
  {
    id: 'slide-05',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-TKDH-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/cntt/',
    alt: 'Banner Khoa Công nghệ',
    openInNewTab: true,
  },
  {
    id: 'slide-06',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-TTNT-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/dl/',
    alt: 'Banner Khoa Du lịch — Khách sạn',
    openInNewTab: true,
  },
  {
    id: 'slide-07',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/03/Desktop-2K8-QTCNTT-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/ktqt/',
    alt: 'Banner Khoa Kinh doanh',
    openInNewTab: true,
  },
  {
    id: 'slide-08',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/03/Desktop-2K8-KDQT-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/tknt/',
    alt: 'Banner Khoa Thiết kế — Nghệ thuật',
    openInNewTab: true,
  },
  {
    id: 'slide-09',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/03/Desktop-2K8-LuatQT-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/mktt/',
    alt: 'Banner Khoa Marketing — Truyền thông',
    openInNewTab: true,
  },
  {
    id: 'slide-10',
    imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/03/Banner-Website-1-compressed.jpg',
    href: 'https://www.hoasen.edu.vn/online/',
    alt: 'Banner đào tạo trực tuyến',
    openInNewTab: true,
  },
]
