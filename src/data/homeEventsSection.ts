/**
 * Dữ liệu khối "Sự kiện" — carousel 11 card, hiển thị 4 card / màn hình lớn.
 */

export type HomeEventItem = {
  id: string
  title: string
  /** Ảnh đại diện (tỉ lệ gần 16:9) */
  imageSrc: string
  imageAlt: string
  /** Định dạng hiển thị DD/MM/YYYY */
  date: string
  href: string
  external?: boolean
}

export type HomeEventsSectionData = {
  sectionTitle: string
  moreLabel: string
  moreHref: string
  items: HomeEventItem[]
}

export const homeEventsSectionData: HomeEventsSectionData = {
  sectionTitle: 'Sự kiện',
  moreLabel: 'XEM THÊM SỰ KIỆN',
  moreHref: 'https://www.hoasen.edu.vn/',
  items: [
    {
      id: 'ev-1',
      title: 'Lễ công bố 5 chương trình đào tạo trọng điểm lĩnh vực công nghiệp thể thao',
      imageSrc: 'https://picsum.photos/id/29/640/360',
      imageAlt: 'Lễ công bố chương trình đào tạo',
      date: '10/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-2',
      title: 'Cuộc thi thiết kế Graffiti cho không gian Bar cao cấp BARSON',
      imageSrc: 'https://picsum.photos/id/1060/640/360',
      imageAlt: 'Cuộc thi thiết kế Graffiti BARSON',
      date: '04/05/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-3',
      title: '“Đồng nhịp sáng tạo – kể nên màn ảnh” cùng chuyên gia điện ảnh và cựu sinh viên HSU',
      imageSrc: 'https://picsum.photos/id/48/640/360',
      imageAlt: 'Workshop điện ảnh HSU',
      date: '20/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-4',
      title: 'Trình bày ý tưởng thiết kế nội thất cùng BLUM Vietnam',
      imageSrc: 'https://picsum.photos/id/193/640/360',
      imageAlt: 'Workshop BLUM Vietnam',
      date: '23/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-5',
      title: 'Workshop “Từ nghiên cứu khoa học đến công bố quốc tế: Cơ sở dữ liệu và Scopus”',
      imageSrc: 'https://picsum.photos/id/180/640/360',
      imageAlt: 'Workshop Scopus và công bố quốc tế',
      date: '09/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-6',
      title: 'Alumni Concert – Hoa Sen Homecoming 2026: Đêm hội âm nhạc và kết nối cựu sinh viên',
      imageSrc: 'https://picsum.photos/id/453/640/360',
      imageAlt: 'Alumni Concert Hoa Sen 2026',
      date: '18/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-7',
      title: 'Đăng ký tham gia Alumni Concert, nhận ngay áo thun độc quyền phiên bản giới hạn',
      imageSrc: 'https://picsum.photos/id/452/640/360',
      imageAlt: 'Đăng ký Alumni Concert',
      date: '18/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-8',
      title: '“Chương trình Quản trị Kinh doanh Tập sự – The Next Generation” dành cho sinh viên năm cuối',
      imageSrc: 'https://picsum.photos/id/201/640/360',
      imageAlt: 'Chương trình Quản trị Kinh doanh Tập sự',
      date: '17/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-9',
      title: 'Hội thảo khởi nghiệp cùng cựu sinh viên HSU và quỹ đầu tư đối tác',
      imageSrc: 'https://picsum.photos/id/26/640/360',
      imageAlt: 'Hội thảo khởi nghiệp HSU',
      date: '15/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-10',
      title: 'Ngày hội tuyển dụng Doanh nghiệp – Kết nối nhà tuyển dụng và sinh viên HSU',
      imageSrc: 'https://picsum.photos/id/1062/640/360',
      imageAlt: 'Ngày hội tuyển dụng HSU',
      date: '25/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'ev-11',
      title: 'Workshop trải nghiệm ngành Truyền thông đa phương tiện và sản xuất nội dung số',
      imageSrc: 'https://picsum.photos/id/119/640/360',
      imageAlt: 'Workshop Truyền thông đa phương tiện',
      date: '12/04/2026',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
  ],
}
