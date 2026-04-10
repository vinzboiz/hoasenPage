/**
 * Khối "Tin tức mới" — featured dạng carousel + 4 tin cột phải.
 */

export type HomeNewsFeatured = {
  imageSrc: string
  imageAlt: string
  title: string
  excerpt: string
  href: string
  external?: boolean
}

export type HomeNewsSideItem = {
  id: string
  imageSrc: string
  imageAlt: string
  category: string
  title: string
  /** Một–hai dòng mô tả (tuỳ chọn) */
  excerpt?: string
  href: string
  external?: boolean
}

export type HomeNewsSectionData = {
  sectionTitle: string
  moreLabel: string
  moreHref: string
  /** Các slide tin nổi bật (carousel) */
  featuredSlides: HomeNewsFeatured[]
  sideList: HomeNewsSideItem[]
}

export const homeNewsSectionData: HomeNewsSectionData = {
  sectionTitle: 'Tin tức mới',
  moreLabel: 'XEM THÊM TIN TỨC',
  moreHref: 'https://www.hoasen.edu.vn/',
  featuredSlides: [
    {
      imageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Mobile-2K8-TKNT-compressed-1.jpg',
      imageAlt: '2K8 chọn ngành Thiết kế nội thất HSU',
      title:
        '2K8 chọn ngành Thiết kế nội thất HSU – Kiến tạo không gian, dẫn lối phong cách sống',
      excerpt:
        'Chương trình đào tạo gắn thực tế, studio hiện đại và cơ hội thực tập tại các đơn vị thiết kế hàng đầu giúp sinh viên làm chỉ công cụ và tư duy sáng tạo.',
      href: 'https://www.hoasen.edu.vn/tknt/',
      external: true,
    },
    {
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/hoc-nganh-tam-ly-hoc-hsu4.jpg',
      imageAlt: 'Đấu trường Thương mại Quốc tế 2026',
      title:
        'Khởi động Đấu trường Thương mại Quốc tế 2026: Sinh viên xây dựng mô hình kinh doanh thực thụ',
      excerpt:
        'Ngày 09/4/2026, Khoa Logistics – Thương mại quốc tế chính thức khởi động cuộc thi IBA 2026, đánh dấu mùa thứ 4 của sân chơi học thuật – trải nghiệm thực chiến.',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/668411041_1376924411128489_670999135961587237_n-compressed.jpg',
      imageAlt: 'Sinh viên Thiết kế nội thất HSU',
      title:
        'Sinh viên Thiết kế nội thất HSU giành giải Ba với thiết kế “không gian biết thở”',
      excerpt:
        'Dự án được đánh giá cao về tính bền vững và trải nghiệm người dùng trong khuôn khổ cuộc thi Panasonic.',
      href: 'https://www.hoasen.edu.vn/tknt/',
      external: true,
    },
  ],
  sideList: [
    {
      id: 'side-1',
      imageSrc:
        'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/Desktop-2K8-TamLyHoc-compressed.jpg',
      imageAlt: 'Tuyển sinh ngành Tâm lý học HSU',
      category: 'Tuyển sinh',
      title:
        '2K8 chọn ngành Tâm lý học HSU: Thấu hiểu con người, theo đuổi nghề bằng sự thấu cảm',
      excerpt:
        'Chương trình kết hợp lý thuyết và thực hành tại phòng lab tâm lý, mở ra nhiều hướng nghề phù hợp.',
      href: 'https://www.hoasen.edu.vn/tuyensinh/',
      external: true,
    },
    {
      id: 'side-2',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/668411041_1376924411128489_670999135961587237_n-compressed.jpg',
      imageAlt: 'Workshop Scopus tại HSU',
      category: 'Đời sống sinh viên',
      title:
        'Cơ sở dữ liệu Scopus – “đòn bẩy” nâng tầm nghiên cứu khoa học và công bố quốc tế tại HSU',
      excerpt:
        'Workshop hướng dẫn truy vấn, đọc bài và chọn tạp chí phù hợp cho nghiên cứu sinh.',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'side-3',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/sinh-vien-hsu-gianh-giai-thiet-ke-noi-that-tu-panasonic7-compressed.jpg',
      imageAlt: 'Sinh viên Thiết kế nội thất HSU',
      category: 'Tài năng Hoa Sen',
      title:
        'Sinh viên Thiết kế nội thất HSU giành giải Ba với thiết kế “không gian biết thở” từ đề bài Panasonic',
      href: 'https://www.hoasen.edu.vn/tknt/',
      external: true,
    },
    {
      id: 'side-4',
      imageSrc: 'https://www.hoasen.edu.vn/wp-content/uploads/2026/04/trao-hoc-bong-den-70-hoc-phi-cho-thi-sinh-thi-dgnl-compressed-1.jpg',
      imageAlt: 'Học bổng Đại học Hoa Sen',
      category: 'Tin tức học bổng',
      title:
        'HSU trao học bổng đến 70% học phí cho thí sinh tham gia kỳ thi Đánh giá năng lực',
      excerpt:
        'Nhiều suất học bổng giá trị dành cho thí sinh đạt thành tích tốt trong kỳ thi.',
      href: 'https://www.hoasen.edu.vn/tuyensinh/',
      external: true,
    },
  ],
}
