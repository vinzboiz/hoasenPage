/**
 * Khối Hợp tác — chỉ số + carousel logo đối tác (10 logo, thay URL trong mảng logos).
 */

export type PartnershipStat = {
  id: string
  value: string
  label: string
}

export type PartnerLogo = {
  id: string
  name: string
  imageSrc: string
  imageAlt: string
  href?: string
  external?: boolean
}

export type HomePartnershipSectionData = {
  sectionTitle: string
  stats: PartnershipStat[]
  logos: PartnerLogo[]
}

export const homePartnershipSectionData: HomePartnershipSectionData = {
  sectionTitle: 'Hợp tác',
  stats: [
    {
      id: 'ps-1',
      value: '+100',
      label: 'Đối tác quốc tế',
    },
    {
      id: 'ps-2',
      value: '+1000',
      label: 'Doanh nghiệp, Hiệp hội nghề nghiệp uy tín',
    },
    {
      id: 'ps-3',
      value: '+60.000',
      label: 'Cựu sinh viên',
    },
  ],
  logos: [
    {
      id: 'pl-1',
      name: 'InterContinental Hotels & Resorts',
      imageSrc: 'https://placehold.co/200x90/f5f5f5/1a1a1a?text=InterContinental',
      imageAlt: 'InterContinental Hotels & Resorts',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-2',
      name: 'ManpowerGroup',
      imageSrc: 'https://placehold.co/200x90/e8f4fc/0d5cab?text=ManpowerGroup',
      imageAlt: 'ManpowerGroup',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-3',
      name: 'Hotel Nikko Saigon',
      imageSrc: 'https://placehold.co/200x90/f5f0e8/5c4033?text=Hotel+Nikko+Saigon',
      imageAlt: 'Hotel Nikko Saigon',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-4',
      name: 'Saigontourist Travel',
      imageSrc: 'https://placehold.co/200x90/fff8e1/1565c0?text=SAIGONTOURIST',
      imageAlt: 'Saigontourist Travel',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-5',
      name: 'Vietcombank',
      imageSrc: 'https://placehold.co/200x90/f1f8f4/1b5e20?text=Vietcombank',
      imageAlt: 'Vietcombank',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-6',
      name: 'Đối tác 6',
      imageSrc: 'https://placehold.co/200x90/fafafa/333333?text=Partner+6',
      imageAlt: 'Đối tác 6',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-7',
      name: 'Đối tác 7',
      imageSrc: 'https://placehold.co/200x90/fafafa/333333?text=Partner+7',
      imageAlt: 'Đối tác 7',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-8',
      name: 'Đối tác 8',
      imageSrc: 'https://placehold.co/200x90/fafafa/333333?text=Partner+8',
      imageAlt: 'Đối tác 8',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-9',
      name: 'Đối tác 9',
      imageSrc: 'https://placehold.co/200x90/fafafa/333333?text=Partner+9',
      imageAlt: 'Đối tác 9',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
    {
      id: 'pl-10',
      name: 'Đối tác 10',
      imageSrc: 'https://placehold.co/200x90/fafafa/333333?text=Partner+10',
      imageAlt: 'Đối tác 10',
      href: 'https://www.hoasen.edu.vn/',
      external: true,
    },
  ],
}
