/**
 * Kiểm định & Chứng nhận quốc tế — 2 ảnh (nội dung đã có sẵn trong ảnh).
 */

export type AccreditationColumn = {
  id: string
  imageSrc: string
  imageAlt: string
}

export type HomeAccreditationSectionData = {
  sectionTitle: string
  columns: [AccreditationColumn, AccreditationColumn]
}

export const homeAccreditationSectionData: HomeAccreditationSectionData = {
  sectionTitle: 'Kiểm định & Chứng nhận quốc tế',
  columns: [
    {
      id: 'acc-kd',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/2-compressed.jpg',
      imageAlt: 'Kiểm định chất lượng quốc tế — Đại học Hoa Sen',
    },
    {
      id: 'acc-cn',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/3-compressed.jpg',
      imageAlt: 'Chứng nhận chất lượng quốc tế — Đại học Hoa Sen',
    },
  ],
}
