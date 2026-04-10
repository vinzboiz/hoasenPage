/**
 * Form đăng ký tư vấn — gán `leftBackgroundImageSrc` khi có ảnh nền cột trái.
 */

export type SelectOption = {
  value: string
  label: string
}

export type HomeConsultationFormData = {
  /** Ảnh nền cột trái (vd: `/images/toa-nha-hsu.jpg`); để trống = chỉ gradient */
  leftBackgroundImageSrc?: string
  /** SVG minh họa tòa nhà (nền trong suốt), hiển thị phía dưới cột trái */
  leftBuildingSvgSrc?: string
  headlineKicker: string
  headlineTitle: string
  labels: {
    fullName: string
    phone: string
    major: string
    province: string
    highSchool: string
  }
  placeholders: {
    major: string
    province: string
    highSchool: string
  }
  majorOptions: SelectOption[]
  provinceOptions: SelectOption[]
  highSchoolOptions: SelectOption[]
  submitLabel: string
}

export const homeConsultationFormData: HomeConsultationFormData = {
  leftBackgroundImageSrc: undefined,
  leftBuildingSvgSrc:
    'https://w.ladicdn.com/679316228971480012fef10c/toanhahsu-20250209100301-g99cg.svg',
  headlineKicker: 'ĐĂNG KÝ TƯ VẤN',
  headlineTitle: 'TRỞ THÀNH TÂN SINH VIÊN ĐẠI HỌC HOA SEN',
  labels: {
    fullName: 'Họ và tên (*)',
    phone: 'Số điện thoại (*)',
    major: 'Ngành học',
    province: 'Tỉnh thành',
    highSchool: 'Trường THPT',
  },
  placeholders: {
    major: '--Ngành/ Chuyên Ngành--',
    province: '-- Chọn tỉnh --',
    highSchool: '-- Chọn Trường --',
  },
  majorOptions: [
    { value: '', label: '--Ngành/ Chuyên Ngành--' },
    { value: 'qtkd', label: 'Quản trị kinh doanh' },
    { value: 'cntt', label: 'Công nghệ thông tin' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'tkdh', label: 'Thiết kế đồ họa' },
    { value: 'qtkh', label: 'Quản trị khách sạn' },
    { value: 'qtdl', label: 'Quản trị du lịch & lữ hành' },
  ],
  provinceOptions: [
    { value: '', label: '-- Chọn tỉnh --' },
    { value: 'hcm', label: 'TP. Hồ Chí Minh' },
    { value: 'hn', label: 'Hà Nội' },
    { value: 'dn', label: 'Đà Nẵng' },
    { value: 'ct', label: 'Cần Thơ' },
    { value: 'other', label: 'Khác' },
  ],
  highSchoolOptions: [
    { value: '', label: '-- Chọn Trường --' },
    { value: 'thpt-1', label: 'THPT (ví dụ 1)' },
    { value: 'thpt-2', label: 'THPT (ví dụ 2)' },
  ],
  submitLabel: 'GỬI ĐĂNG KÝ',
}
