/** Liên kết menu header — đồng bộ với cấu trúc hoasen.edu.vn (crawl) */

export type HeaderHref = {
  label: string
  href: string
  external?: boolean
}

export type HeaderSection = {
  title: string
  href: string
  links: HeaderHref[]
}

export type MegaColumn = {
  columnTitle: string
  columnTitleHref: string
  sections: HeaderSection[]
}

export type MenuDropdown = {
  kind: 'dropdown'
  id: string
  label: string
  href: string
  items: HeaderHref[]
}

export type MenuMega = {
  kind: 'mega'
  id: string
  label: string
  href: string
  columns: MegaColumn[]
}

export type MenuLink = {
  kind: 'link'
  id: string
  label: string
  href: string
  external?: boolean
}

export type MainMenuEntry = MenuDropdown | MenuMega | MenuLink

export const STUDENT_PORTAL_HREF = 'http://htttsv.hoasen.edu.vn/'
export const SITE_HOME_VI = 'https://www.hoasen.edu.vn/'
export const SITE_HOME_EN = 'https://www.hoasen.edu.vn/en/'

export const mainDesktopMenu: MainMenuEntry[] = [
  {
    kind: 'dropdown',
    id: 've-hsu',
    label: 'Về HSU',
    href: 'https://www.hoasen.edu.vn/ve-hsu/',
    items: [
      { label: 'Tổng quan', href: 'https://www.hoasen.edu.vn/ve-hsu/tong-quan/' },
      { label: 'Hệ thống nhận diện', href: 'https://www.hoasen.edu.vn/ve-hsu/he-thong-nhan-dien/' },
    ],
  },
  {
    kind: 'mega',
    id: 'dao-tao',
    label: 'Đào tạo',
    href: 'https://www.hoasen.edu.vn/education/',
    columns: [
      {
        columnTitle: 'Đào tạo',
        columnTitleHref: 'https://www.hoasen.edu.vn/dao-tao/',
        sections: [
          {
            title: 'Chương trình đào tạo',
            href: '#',
            links: [
              { label: 'Đại học', href: 'https://www.hoasen.edu.vn/dao-tao/dai-hoc/' },
              { label: 'Đào tạo Quốc tế', href: 'https://www.hoasen.edu.vn/demontfort/' },
              { label: 'Đào tạo trực tuyến', href: 'https://www.hoasen.edu.vn/online/' },
              { label: 'Sau Đại học', href: 'https://www.hoasen.edu.vn/saudaihoc/' },
              { label: 'Du học chuyển tiếp', href: 'https://www.hoasen.edu.vn/pathway/' },
            ],
          },
          {
            title: 'Hồ sơ mở ngành',
            href: '#',
            links: [
              { label: 'Trình độ Đại học', href: 'https://www.hoasen.edu.vn/dtdh/van-ban-bieu-mau/ho-so-mo-nganh/' },
              { label: 'Trình độ Thạc sĩ', href: 'https://www.hoasen.edu.vn/saudaihoc/gioi-thieu/ho-so-mo-nganh/' },
            ],
          },
        ],
      },
      {
        columnTitle: 'Đơn vị',
        columnTitleHref: '#',
        sections: [
          {
            title: 'Khoa',
            href: '#',
            links: [
              { label: 'Khoa Công nghệ', href: 'https://www.hoasen.edu.vn/cntt/' },
              { label: 'Khoa Du lịch – Nhà hàng – Khách sạn', href: 'https://www.hoasen.edu.vn/dl/' },
              { label: 'Khoa Kinh doanh', href: 'https://www.hoasen.edu.vn/ktqt/' },
              { label: 'Khoa Luật', href: 'https://www.hoasen.edu.vn/khxh/' },
              { label: 'Khoa Logistics – Thương mại quốc tế', href: 'https://www.hoasen.edu.vn/lgtmqt/' },
              { label: 'Khoa Marketing – Truyền thông', href: 'https://www.hoasen.edu.vn/mktt/' },
              { label: 'Khoa Ngôn ngữ – Tâm lý', href: 'https://www.hoasen.edu.vn/nn/' },
              { label: 'Khoa Thiết kế – Nghệ thuật', href: 'https://www.hoasen.edu.vn/tknt/' },
            ],
          },
          {
            title: 'Viện',
            href: '#',
            links: [
              { label: 'Viện Sau Đại học và Lãnh đạo', href: 'https://www.hoasen.edu.vn/saudaihoc/' },
              { label: 'Viện Đào tạo trực tuyến', href: 'https://www.hoasen.edu.vn/online' },
              { label: 'Viện Đào tạo Quốc tế', href: 'https://www.hoasen.edu.vn/hsu-iie/' },
            ],
          },
          {
            title: 'Phòng',
            href: '#',
            links: [
              { label: 'Phòng Đảm bảo chất lượng', href: 'https://www.hoasen.edu.vn/dbclkt/' },
              { label: 'Phòng Đào tạo đại học', href: 'https://www.hoasen.edu.vn/dtdh/' },
              { label: 'Phòng Hợp tác Quốc tế', href: 'https://www.hoasen.edu.vn/htqt/' },
              { label: 'Thư viện', href: 'https://www.hoasen.edu.vn/thuvien/' },
            ],
          },
          {
            title: 'Trung tâm',
            href: '#',
            links: [
              { label: 'Tuyển sinh', href: 'https://www.hoasen.edu.vn/tuyensinh/' },
              {
                label: 'Trung tâm Trải nghiệm sinh viên và Quan hệ doanh nghiệp',
                href: 'https://www.hoasen.edu.vn/so-tay-sinh-vien',
              },
            ],
          },
          {
            title: 'Đoàn thể',
            href: '#',
            links: [{ label: 'Đoàn và Hội Sinh viên', href: 'https://www.hoasen.edu.vn/dvhsv/' }],
          },
        ],
      },
    ],
  },
  {
    kind: 'dropdown',
    id: 'tuyen-sinh',
    label: 'Tuyển sinh',
    href: 'https://www.hoasen.edu.vn/tuyensinh/',
    items: [
      { label: 'Đại học', href: 'https://www.hoasen.edu.vn/tuyensinh/' },
      { label: 'Đào tạo trực tuyến', href: 'https://www.hoasen.edu.vn/online' },
      { label: 'Đào tạo Quốc tế', href: 'https://www.hoasen.edu.vn/hsu-iie/' },
    ],
  },
  {
    kind: 'link',
    id: 'lkqt',
    label: 'Liên kết Quốc tế',
    href: 'https://www.hoasen.edu.vn/hsu-iie/',
  },
  {
    kind: 'dropdown',
    id: 'so-tay',
    label: 'Sổ tay sinh viên',
    href: 'https://www.hoasen.edu.vn/so-tay-sinh-vien/',
    items: [{ label: 'Cơ hội việc làm', href: 'https://career.hoasen.edu.vn/vi', external: true }],
  },
  {
    kind: 'link',
    id: 'tuyen-dung',
    label: 'Tuyển dụng',
    href: 'https://talentnetwork.hoasen.edu.vn/',
    external: true,
  },
  {
    kind: 'link',
    id: 'lien-he',
    label: 'Liên hệ',
    href: 'https://www.hoasen.edu.vn/lien-he/',
  },
]
