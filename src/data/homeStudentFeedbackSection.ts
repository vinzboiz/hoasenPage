/**
 * Phản hồi sinh viên — 5 mục; mỗi mục 2 ảnh (ảnh chính + ảnh phụ) trong data.
 */

export type StudentFeedbackItem = {
  id: string
  /** Nội dung trích dẫn (hiển thị nghiêng) */
  quote: string
  /** Tên hiển thị (thường IN HOA) */
  name: string
  /** Ví dụ: Sinh viên ngành … */
  major: string
  /** Chương trình / khóa học (tuỳ mục) */
  program?: string
  /** Dòng mô tả thêm (huy chương, thành tích…) */
  detailLines?: string[]
  imagePrimary: string
  imagePrimaryAlt: string
  imageSecondary: string
  imageSecondaryAlt: string
}

export type HomeStudentFeedbackSectionData = {
  sectionTitle: string
  items: StudentFeedbackItem[]
}

export const homeStudentFeedbackSectionData: HomeStudentFeedbackSectionData = {
  sectionTitle: 'Phản hồi sinh viên',
  items: [
    {
      id: 'fb-1',
      quote:
        'Ngoài việc học, HSU có rất nhiều hoạt động cho sinh viên. Em đã tham gia giải đấu bóng đá 5:5 với các bạn sinh viên. Ngoài ra, em đã cùng các bạn sinh viên của đề án Saigon Corner khám phá văn hóa và ẩm thực đường phố của Sài Gòn.',
      name: 'LÉON DEBBAUT (BỈ)',
      major: 'Sinh viên ngành Kinh doanh Quốc tế',
      program: 'Chương trình trao đổi Sinh viên Quốc tế HSU',
      imagePrimary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/MAX0986.jpg',
      imagePrimaryAlt: 'Chân dung sinh viên Léon Debbaut',
      imageSecondary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/MAX0058.jpg',
      imageSecondaryAlt: 'Hoạt động ngoại khóa của sinh viên',
    },
    {
      id: 'fb-2',
      quote:
        'Môi trường HSU giúp em phát triển cả học thuật lẫn kỹ năng thể thao. Đội ngũ giảng viên tận tâm và các hoạt động ngoại khóa đa dạng đã tiếp thêm động lực cho em mỗi ngày.',
      name: 'NGUYỄN THỊ THẢO',
      major: 'Sinh viên ngành Quản trị Nhân lực',
      program: undefined,
      detailLines: [
        '2 Huy Chương Vàng tại SEAGAME 31&32',
        '2 Huy Chương Vàng tại Giải Bơi – Lặn Vô địch Quốc gia 2023',
      ],
      imagePrimary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/MAX0058.jpg',
      imagePrimaryAlt: 'Chân dung sinh viên Nguyễn Thị Thảo',
      imageSecondary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-6.png',
      imageSecondaryAlt: 'Sinh viên trong hoạt động tập luyện',
    },
    {
      id: 'fb-3',
      quote:
        'Em được trải nghiệm mô hình học tập kết hợp thực tập doanh nghiệp sớm, giúp em tự tin hơn khi làm việc nhóm và trình bày trước hội đồng.',
      name: 'TRẦN MINH KHANG',
      major: 'Sinh viên ngành Marketing số',
      program: 'Chương trình cử nhân chuẩn quốc tế',
      imagePrimary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-6.png',
      imagePrimaryAlt: 'Chân dung sinh viên Trần Minh Khang',
      imageSecondary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-8.png',
      imageSecondaryAlt: 'Sinh viên trong buổi thực tập',
    },
    {
      id: 'fb-4',
      quote:
        'Các câu lạc bộ và cuộc thi học thuật tại HSU mở ra cho em nhiều cơ hội kết nối với anh chị cựu sinh viên và doanh nghiệp đối tác.',
      name: 'PHẠM THỊ NGỌC HÂN',
      major: 'Sinh viên ngành Tài chính – Ngân hàng',
      program: undefined,
      detailLines: ['Giải Nhì cuộc thi phân tích báo cáo tài chính 2024'],
      imagePrimary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-8.png',
      imagePrimaryAlt: 'Chân dung sinh viên Phạm Thị Ngọc Hân',
      imageSecondary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-9.png',
      imageSecondaryAlt: 'Sinh viên nhận giải thưởng',
    },
    {
      id: 'fb-5',
      quote:
        'Không gian học tập hiện đại và thư viện tài nguyên phong phú giúp em chủ động nghiên cứu. Em đặc biệt thích các workshop kỹ năng mềm mỗi học kỳ.',
      name: 'LÊ HOÀNG NAM',
      major: 'Sinh viên ngành Công nghệ thông tin',
      program: 'Chương trình đại học chính quy',
      imagePrimary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2023/10/New-Project-9.png',
      imagePrimaryAlt: 'Chân dung sinh viên Lê Hoàng Nam',
      imageSecondary:
        'https://www.hoasen.edu.vn/wp-content/uploads/2024/11/MAX0986.jpg',
      imageSecondaryAlt: 'Sinh viên tại phòng lab',
    },
  ],
}
