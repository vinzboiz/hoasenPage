/**
 * Lưới ảnh (3 cột) — thay `imageSrc` bằng đường dẫn ảnh thật.
 * Cột 2: ảnh 5 (midTop) = 1/3 chiều cao khối; ảnh 7 (midBottom) = 2/3 chiều cao ảnh 4 (tallLeft).
 */

export type GalleryMosaicSlot =
  | 'topLeft'
  | 'topCenter'
  | 'topRight'
  | 'tallLeft'
  | 'midTop'
  | 'midBottom'
  | 'rightTop'
  | 'rightMid'
  | 'rightBottom'

export type GalleryMosaicItem = {
  id: string
  slot: GalleryMosaicSlot
  imageSrc: string
  imageAlt: string
}

export type HomeGalleryMosaicData = {
  /** Đặt tiêu đề trống nếu không hiển thị */
  sectionTitle?: string
  items: GalleryMosaicItem[]
}

export const homeGalleryMosaicData: HomeGalleryMosaicData = {
  sectionTitle: '',
  items: [
    {
      id: 'gm-1',
      slot: 'topLeft',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/02/unesco-hsu.jpg',
      imageAlt: 'Hoạt động 1',
    },
    {
      id: 'gm-2',
      slot: 'topCenter',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/DDKTTG.jpg',
      imageAlt: 'Hoạt động 2',
    },
    {
      id: 'gm-3',
      slot: 'topRight',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/02/thu-khoa-hsu.jpg',
      imageAlt: 'Hoạt động 3',
    },
    {
      id: 'gm-4',
      slot: 'tallLeft',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/Gallery-3-1.png',
      imageAlt: 'Hoạt động 4',
    },
    {
      id: 'gm-5',
      slot: 'midTop',
      imageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2026/02/MAX0972.jpeg',
      imageAlt: 'Hoạt động 5',
    },
    {
      id: 'gm-6',
      slot: 'rightTop',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/02/welcome-day-6.jpg',
      imageAlt: 'Hoạt động 6',
    },
    {
      id: 'gm-7',
      slot: 'midBottom',
      imageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2026/02/van-xuan.jpg',
      imageAlt: 'Hoạt động 7',
    },
    {
      id: 'gm-8',
      slot: 'rightMid',
      imageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/DDKTTG.jpg',
      imageAlt: 'Hoạt động 8',
    },
    {
      id: 'gm-9',
      slot: 'rightBottom',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/Gallery-6.jpg',
      imageAlt: 'Hoạt động 9',
    },
  ],
}
