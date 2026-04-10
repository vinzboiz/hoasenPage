/** Nội dung footer + widget chat (chỉ giao diện) */

export type FooterCampus = {
  id: string
  name: string
  address: string
}

export type FooterUtilityLink = {
  id: string
  label: string
  href: string
}

export type SocialLink = {
  id: string
  label: string
  href: string
  /** 'facebook' | 'youtube' | 'tiktok' | 'zalo' */
  kind: 'facebook' | 'youtube' | 'tiktok' | 'zalo'
}

export type HomeFooterData = {
  brandLine: string
  slogan: string
  campuses: FooterCampus[]
  hotlineLabel: string
  hotlineNumbers: string[]
  hotlineTelHrefs: string[]
  utilityTitle: string
  utilityLinksLeft: FooterUtilityLink[]
  utilityLinksRight: FooterUtilityLink[]
  facebookCard: {
    pageName: string
    followerCount: string
    profileImageSrc?: string
  }
  appStoreHref: string
  googlePlayHref: string
  copyrightHtml: string
  socialLinks: SocialLink[]
  chatWidget: {
    title: string
    subtitle: string
    intro: string
    fields: { id: string; label: string; required?: boolean }[]
    submitLabel: string
  }
}

export const homeFooterData: HomeFooterData = {
  brandLine: 'ĐẠI HỌC HOA SEN',
  slogan: 'TÔN TRỌNG SỰ KHÁC BIỆT',
  campuses: [
    {
      id: 'c1',
      name: 'Trụ sở chính:',
      address:
        '08 Nguyễn Văn Tráng, Phường Bến Thành, TP. Hồ Chí Minh',
    },
    {
      id: 'c2',
      name: 'CS Cao Thắng:',
      address: '93 Cao Thắng, Phường Bàn Cờ, TP. Hồ Chí Minh',
    },
    {
      id: 'c3',
      name: 'CS Thành Thái:',
      address: '7/1 Thành Thái, Phường Diên Hồng, TP. Hồ Chí Minh',
    },
    {
      id: 'c4',
      name: 'CS Quang Trung:',
      address:
        'Lô 10, Đường số 3, Công viên Phần mềm Quang Trung, Phường Trung Mỹ Tây, TP. Hồ Chí Minh',
    },
  ],
  hotlineLabel: 'HOTLINE :',
  hotlineNumbers: ['028 7300 7272', '028 7309 1991'],
  hotlineTelHrefs: ['tel:02873007272', 'tel:02873091991'],
  utilityTitle: 'Tiện ích khác',
  utilityLinksLeft: [
    { id: 'u1', label: 'Cổng thông tin sinh viên', href: '#' },
    { id: 'u2', label: 'Sổ tay sinh viên', href: '#' },
    { id: 'u3', label: 'Tra cứu văn bằng', href: '#' },
  ],
  utilityLinksRight: [
    { id: 'u4', label: 'Tuyển dụng nhân sự', href: '#' },
    { id: 'u5', label: 'Thư viện', href: '#' },
    { id: 'u6', label: 'Liên hệ', href: '#' },
  ],
  facebookCard: {
    pageName: 'Đại Học Hoa Sen',
    followerCount: '190.789',
  },
  appStoreHref: '#',
  googlePlayHref: '#',
  copyrightHtml:
    'Bản quyền thuộc về Trường Đại học Hoa Sen.',
  socialLinks: [
    {
      id: 's1',
      label: 'Facebook',
      href: 'https://www.facebook.com/',
      kind: 'facebook',
    },
    {
      id: 's2',
      label: 'YouTube',
      href: 'https://www.youtube.com/',
      kind: 'youtube',
    },
    {
      id: 's3',
      label: 'TikTok',
      href: 'https://www.tiktok.com/',
      kind: 'tiktok',
    },
    {
      id: 's4',
      label: 'Zalo',
      href: 'https://zalo.me/',
      kind: 'zalo',
    },
  ],
  chatWidget: {
    title: 'Trường Đại học Hoa Sen',
    subtitle: 'Chuyên viên tư vấn tuyển sinh luôn sẵn sàng hỗ trợ bạn.',
    intro:
      'Mời bạn để lại thông tin, chuyên viên tư vấn tuyển sinh sẽ liên hệ ngay!',
    fields: [
      { id: 'major', label: 'Bạn quan tâm Ngành học nào?' },
      {
        id: 'province',
        label: 'Bạn học cấp 3 tại Tỉnh thành nào? (trước sáp nhập)',
        required: true,
      },
      { id: 'name', label: 'Họ và tên', required: true },
      { id: 'phone', label: 'Số điện thoại/ Số Zalo', required: true },
      { id: 'school', label: 'Tên trường THPT của bạn?', required: true },
    ],
    submitLabel: 'Bắt đầu hội thoại',
  },
}
