/**
 * Khối Đào tạo — 4 card cố định; icon nhãn dùng chung cho mọi card.
 */

export const PROGRAMS_CAROUSEL_LABEL_ICON_SRC =
  'https://www.hoasen.edu.vn/wp-content/uploads/2025/01/Artboard-82@4x.png'

export type ProgramsCarouselItem = {
  id: string
  title: string
  imageSrc: string
  imageAlt: string
  href: string
  external?: boolean
}

export const programsCarouselItems: ProgramsCarouselItem[] = [
  {
    id: 'pc-1',
    title: 'Đại học',
    imageSrc: 'https://picsum.photos/id/64/800/500',
    imageAlt: 'Chương trình đại học HSU',
    href: 'https://www.hoasen.edu.vn/',
    external: true,
  },
  {
    id: 'pc-2',
    title: 'Đào tạo Quốc tế',
    imageSrc: 'https://picsum.photos/id/180/800/500',
    imageAlt: 'Đào tạo quốc tế',
    href: 'https://www.hoasen.edu.vn/',
    external: true,
  },
  {
    id: 'pc-3',
    title: 'Đào tạo trực tuyến',
    imageSrc: 'https://picsum.photos/id/1062/800/500',
    imageAlt: 'Đào tạo trực tuyến',
    href: 'https://www.hoasen.edu.vn/',
    external: true,
  },
  {
    id: 'pc-4',
    title: 'Sau đại học',
    imageSrc: 'https://picsum.photos/id/29/800/500',
    imageAlt: 'Đào tạo sau đại học',
    href: 'https://www.hoasen.edu.vn/',
    external: true,
  },
]
