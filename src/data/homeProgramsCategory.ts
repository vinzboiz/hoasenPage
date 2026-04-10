/**
 * Khối "Chương trình đào tạo" — nhóm ngành + link (đồng bộ cấu trúc trang HSU).
 * Sửa / bổ sung link trực tiếp tại đây.
 */

export type ProgramCategoryLink = {
  id: string
  label: string
  href: string
}

export type ProgramCategoryBlock = {
  id: string
  heading: string
  links: ProgramCategoryLink[]
}

export type HomeProgramsCategoryData = {
  sectionTitle: string
  ctaLabel: string
  ctaHref: string
  searchPlaceholder: string
  leftColumn: ProgramCategoryBlock[]
  middleColumn: ProgramCategoryBlock[]
  facultySidebar: {
    heading: string
    links: ProgramCategoryLink[]
  }
}

export const homeProgramsCategoryData: HomeProgramsCategoryData = {
  sectionTitle: 'Chương trình đào tạo',
  ctaLabel: 'Chi tiết thông tin tuyển sinh',
  ctaHref: 'https://www.hoasen.edu.vn/tuyensinh/',
  searchPlaceholder: 'Nhập ngành học muốn tìm',
  leftColumn: [
    {
      id: 'lc-kinh-doanh',
      heading: 'Kinh doanh',
      links: [
        {
          id: 'lc-kd-1',
          label: 'Quản trị kinh doanh',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-kinh-doanh/',
        },
        {
          id: 'lc-kd-2',
          label: 'Phân tích dữ liệu kinh doanh',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-phan-tich-du-lieu-kinh-doanh/',
        },
        {
          id: 'lc-kd-3',
          label: 'Quản lý chuyển đổi số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-ly-chuyen-doi-so/',
        },
        {
          id: 'lc-kd-4',
          label: 'Quản trị nhân lực',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-nhan-luc/',
        },
        {
          id: 'lc-kd-5',
          label: 'Kinh tế Thể thao',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kinh-te-the-thao/',
        },
        {
          id: 'lc-kd-6',
          label: 'Kế toán – Kiểm toán',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-ke-toan-kiem-toan/',
        },
        {
          id: 'lc-kd-7',
          label: 'Tài chính – Ngân hàng',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-tai-chinh-ngan-hang/',
        },
      ],
    },
    {
      id: 'lc-thiet-ke',
      heading: 'Thiết kế – Nghệ thuật',
      links: [
        {
          id: 'lc-tk-1',
          label: 'Thiết kế thời trang',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-thiet-ke-thoi-trang/',
        },
        {
          id: 'lc-tk-2',
          label: 'Kinh doanh thời trang',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kinh-doanh-thoi-trang/',
        },
        {
          id: 'lc-tk-3',
          label: 'Thiết kế đồ họa',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-thiet-ke-do-hoa/',
        },
        {
          id: 'lc-tk-4',
          label: 'Thiết kế nội thất',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-thiet-ke-noi-that/',
        },
        {
          id: 'lc-tk-5',
          label: 'Nghệ thuật số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-nghe-thuat-so/',
        },
      ],
    },
    {
      id: 'lc-logistics',
      heading: 'Logistics – Thương mại Quốc tế',
      links: [
        {
          id: 'lc-lg-1',
          label: 'Kinh doanh quốc tế',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kinh-doanh-quoc-te/',
        },
        {
          id: 'lc-lg-2',
          label: 'Kinh tế hàng không thông minh',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kinh-te-hang-khong-thong-minh/',
        },
        {
          id: 'lc-lg-3',
          label: 'Logistics và Quản lý chuỗi cung ứng',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-logistics-quan-ly-chuoi-cung-ung/',
        },
        {
          id: 'lc-lg-4',
          label: 'Kinh doanh trực tuyến',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kinh-doanh-truc-tuyen/',
        },
        {
          id: 'lc-lg-5',
          label: 'Quản trị trải nghiệm khách hàng số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-trai-nghiem-khach-hang-so/',
        },
      ],
    },
    {
      id: 'lc-mk',
      heading: 'Marketing – Truyền thông',
      links: [
        {
          id: 'lc-mk-1',
          label: 'Marketing',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-marketing/',
        },
        {
          id: 'lc-mk-2',
          label: 'Digital Marketing',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-digital-marketing/',
        },
        {
          id: 'lc-mk-3',
          label: 'Quản trị công nghệ truyền thông',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-cong-nghe-truyen-thong/',
        },
        {
          id: 'lc-mk-4',
          label: 'Truyền thông đa phương tiện',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-truyen-thong-da-phuong-tien/',
        },
        {
          id: 'lc-mk-5',
          label: 'Quan hệ công chúng',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-he-cong-chung/',
        },
      ],
    },
  ],
  middleColumn: [
    {
      id: 'mc-dl',
      heading: 'Du lịch – Nhà hàng – Khách sạn',
      links: [
        {
          id: 'mc-dl-1',
          label: 'Quản trị dịch vụ du lịch và lữ hành',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-dich-vu-du-lich-lu-hanh/',
        },
        {
          id: 'mc-dl-2',
          label: 'Quản trị du lịch số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-du-lich-so/',
        },
        {
          id: 'mc-dl-3',
          label: 'Quản trị khách sạn',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-khach-san/',
        },
        {
          id: 'mc-dl-4',
          label: 'Quản trị dịch vụ cao cấp',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-dich-vu-cao-cap/',
        },
        {
          id: 'mc-dl-5',
          label: 'Quản trị nhà hàng và dịch vụ ăn uống',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-nha-hang-va-dich-vu-an-uong/',
        },
        {
          id: 'mc-dl-6',
          label: 'Quản trị sự kiện',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-quan-tri-su-kien/',
        },
        {
          id: 'mc-dl-7',
          label: 'Hoa Sen Elite – Quản trị khách sạn',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-hoa-sen-elite-quan-tri-khach-san/',
        },
        {
          id: 'mc-dl-8',
          label: 'Hoa Sen Elite – Quản trị nhà hàng',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-hoa-sen-elite-quan-tri-nha-hang-dich-vu-an-uong/',
        },
      ],
    },
    {
      id: 'mc-cn',
      heading: 'Công nghệ',
      links: [
        {
          id: 'mc-cn-1',
          label: 'Công nghệ thông tin',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-cong-nghe-thong-tin/',
        },
        {
          id: 'mc-cn-2',
          label: 'Công nghệ ứng dụng số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-cong-nghe-ung-dung-so/',
        },
        {
          id: 'mc-cn-3',
          label: 'Trí tuệ nhân tạo',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-tri-tue-nhan-tao/',
        },
        {
          id: 'mc-cn-4',
          label: 'Doanh nghiệp số và ứng dụng AI',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-doanh-nghiep-so-va-ung-dung-AI/',
        },
        {
          id: 'mc-cn-5',
          label: 'An ninh mạng',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-an-ninh-mang/',
        },
        {
          id: 'mc-cn-6',
          label: 'Kỹ thuật phần mềm',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-ky-thuat-phan-mem/',
        },
        {
          id: 'mc-cn-7',
          label: 'Kiểm thử phần mềm',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-kiem-thu-phan-mem/',
        },
      ],
    },
    {
      id: 'mc-luat',
      heading: 'Khoa Luật',
      links: [
        {
          id: 'mc-lt-1',
          label: 'Luật',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-luat/',
        },
        {
          id: 'mc-lt-2',
          label: 'Luật Hình sự và Tố tụng hình sự',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-luat-hinh-su-va-to-tung-hinh-su/',
        },
        {
          id: 'mc-lt-3',
          label: 'Luật kinh tế',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-luat-kinh-te/',
        },
        {
          id: 'mc-lt-4',
          label: 'Luật kinh doanh số',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-luat-kinh-doanh-so/',
        },
        {
          id: 'mc-lt-5',
          label: 'Luật Thương mại quốc tế',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-luat-thuong-mai-quoc-te/',
        },
      ],
    },
    {
      id: 'mc-nn',
      heading: 'Ngôn ngữ – Tâm lý',
      links: [
        {
          id: 'mc-nn-1',
          label: 'Giảng dạy tiếng Anh',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-giang-day-tieng-anh/',
        },
        {
          id: 'mc-nn-2',
          label: 'Tiếng Anh thương mại và Truyền thông doanh nghiệp',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-tieng-anh-thuong-mai-va-truyen-thong-doanh-nghiep/',
        },
        {
          id: 'mc-nn-3',
          label: 'Ngôn ngữ và Văn hóa Trung Quốc',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-ngon-ngu-trung-quoc/',
        },
        {
          id: 'mc-nn-4',
          label: 'Giảng dạy tiếng Trung Quốc',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-giang-day-tieng-trung-quoc/',
        },
        {
          id: 'mc-nn-5',
          label: 'Ngôn ngữ Hàn Quốc',
          href: 'https://www.hoasen.edu.vn/tuyensinh/education/chuong-trinh-ngon-ngu-han-quoc/',
        },
        {
          id: 'mc-nn-6',
          label: 'Tâm lý học',
          href: 'https://www.hoasen.edu.vn/nn/nganh-tam-ly-hoc/',
        },
      ],
    },
    {
      id: 'mc-dmu',
      heading: 'Chương trình liên kết quốc tế DMU – HSU',
      links: [
        {
          id: 'mc-dm-1',
          label: 'Kinh doanh Quốc tế',
          href: 'https://www.hoasen.edu.vn/demontfort/education/cu-nhan-kinh-doanh-quoc-te-2025/',
        },
        {
          id: 'mc-dm-2',
          label: 'Marketing',
          href: 'https://www.hoasen.edu.vn/demontfort/education/cu-nhan-marketing-2025/',
        },
        {
          id: 'mc-dm-3',
          label: 'Thiết kế đồ họa',
          href: 'https://www.hoasen.edu.vn/demontfort/education/cu-nhan-thiet-ke-do-hoa-2025/',
        },
        {
          id: 'mc-dm-4',
          label: 'Quản trị kinh doanh',
          href: 'https://www.hoasen.edu.vn/demontfort/education/cu-nhan-quan-tri-kinh-doanh',
        },
        {
          id: 'mc-dm-5',
          label: 'Công nghệ tài chính',
          href: 'https://www.hoasen.edu.vn/demontfort/education/cu-nhan-cong-nghe-tai-chinh',
        },
      ],
    },
    {
      id: 'mc-pathway',
      heading: 'Chương trình Hoa Sen Pathway',
      links: [
        {
          id: 'mc-pw-1',
          label: 'Hoa Sen Pathway',
          href: 'https://www.hoasen.edu.vn/pathway/lo-trinh-2-2/',
        },
      ],
    },
  ],
  facultySidebar: {
    heading: 'Các Khoa và Viện đào tạo',
    links: [
      {
        id: 'fb-1',
        label: 'Khoa Kinh doanh',
        href: 'https://www.hoasen.edu.vn/ktqt/',
      },
      {
        id: 'fb-2',
        label: 'Khoa Du lịch – Nhà hàng – Khách sạn',
        href: 'https://www.hoasen.edu.vn/dl/',
      },
      {
        id: 'fb-3',
        label: 'Khoa Thiết kế – Nghệ Thuật',
        href: 'https://www.hoasen.edu.vn/tknt/',
      },
      {
        id: 'fb-4',
        label: 'Khoa Logistics – Thương mại Quốc tế',
        href: 'https://www.hoasen.edu.vn/lgtmqt/',
      },
      {
        id: 'fb-5',
        label: 'Khoa Công nghệ',
        href: 'https://www.hoasen.edu.vn/cntt/',
      },
      {
        id: 'fb-6',
        label: 'Khoa Luật',
        href: 'https://www.hoasen.edu.vn/khxh/',
      },
      {
        id: 'fb-7',
        label: 'Khoa Ngôn ngữ – Tâm lý',
        href: 'https://www.hoasen.edu.vn/nn/',
      },
      {
        id: 'fb-8',
        label: 'Khoa Marketing – Truyền thông',
        href: 'https://www.hoasen.edu.vn/mktt/',
      },
      {
        id: 'fb-9',
        label: 'Viện Sau Đại học và Lãnh đạo',
        href: 'https://www.hoasen.edu.vn/saudaihoc/',
      },
      {
        id: 'fb-10',
        label: 'Viện Đào tạo và Hợp tác Quốc tế',
        href: 'https://www.hoasen.edu.vn/hsu-iie/',
      },
      {
        id: 'fb-11',
        label: 'Viện Đào tạo trực tuyến',
        href: 'https://www.hoasen.edu.vn/online',
      },
      {
        id: 'fb-12',
        label: 'Trung tâm Thông tin – Thư viện',
        href: 'https://www.hoasen.edu.vn/thuvien/',
      },
    ],
  },
}
