export type QuizOption = { value: string; label: string; sublabel?: string };

export type QuizQuestion = {
  id: string;
  title: string;
  caption?: string;
  type: "single" | "multi" | "text";
  placeholder?: string;
  maxSelect?: number;
  options?: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  { id: "name", type: "text", title: "Họ tên học viên", placeholder: "Nguyễn Minh Anh" },
  { id: "current-year", type: "single", title: "Lớp/năm học hiện tại", options: [
    { value: "grade-10-11", label: "Lớp 10–11" }, { value: "grade-12", label: "Lớp 12" },
    { value: "university-1-2", label: "Đại học năm 1–2" }, { value: "university-3-4", label: "Đại học năm 3–4" },
    { value: "graduated", label: "Đã tốt nghiệp / đang đi làm" },
  ]},
  { id: "level", type: "single", title: "Bậc học muốn ứng tuyển tại Pháp", options: [
    { value: "bachelor", label: "Licence / Bachelor" }, { value: "master", label: "Master" },
    { value: "grande-ecole", label: "Grande École / Kỹ sư" }, { value: "unsure", label: "Chưa xác định" },
  ]},
  { id: "field", type: "text", title: "Ngành/chương trình quan tâm", placeholder: "Ví dụ: Data Science, Business Analytics..." },
  { id: "intake", type: "single", title: "Dự định nhập học kỳ nào?", options: [
    { value: "2026", label: "Năm 2026" }, { value: "2027", label: "Năm 2027" },
    { value: "2028", label: "Năm 2028 trở đi" }, { value: "unsure", label: "Chưa chắc" },
  ]},
  { id: "language", type: "multi", maxSelect: 2, title: "Trình độ tiếng Pháp/tiếng Anh hiện tại", caption: "Chọn tối đa 2.", options: [
    { value: "french-none", label: "Tiếng Pháp: chưa học" }, { value: "french-a1-a2", label: "Tiếng Pháp: A1–A2" },
    { value: "french-b1-b2", label: "Tiếng Pháp: B1–B2+" }, { value: "english-under-6", label: "IELTS dưới 6.0 / tương đương" },
    { value: "english-6-7", label: "IELTS 6.0–7.0" }, { value: "english-7-plus", label: "IELTS trên 7.0" },
  ]},
  { id: "gpa", type: "single", title: "Điểm trung bình/GPA hiện tại", options: [
    { value: "high", label: "Từ 8.5/10 hoặc tương đương" }, { value: "mid", label: "7.0–8.4/10" },
    { value: "developing", label: "Dưới 7.0/10" }, { value: "other", label: "Hệ điểm khác / chưa rõ" },
  ]},
  { id: "assets", type: "multi", title: "Bạn đã có CV/motivation letter/project chưa?", options: [
    { value: "cv", label: "Đã có CV" }, { value: "letter", label: "Đã có motivation letter" },
    { value: "project", label: "Đã có project/portfolio" }, { value: "none", label: "Chưa có" },
  ]},
  { id: "challenge", type: "multi", maxSelect: 3, title: "Khó khăn lớn nhất hiện tại là gì?", caption: "Chọn tối đa 3.", options: [
    { value: "direction", label: "Chưa rõ ngành/trường" }, { value: "weak-profile", label: "Hồ sơ còn mỏng" },
    { value: "documents", label: "CV/motivation letter" }, { value: "portfolio", label: "Thiếu project/portfolio" },
    { value: "language", label: "Ngoại ngữ" }, { value: "interview", label: "Phỏng vấn Campus France" },
    { value: "timeline", label: "Timeline và giấy tờ" },
  ]},
  { id: "weekly-time", type: "single", title: "Bạn có thể dành bao nhiêu giờ mỗi tuần để chuẩn bị?", options: [
    { value: "under-3", label: "Dưới 3 giờ" }, { value: "3-5", label: "3–5 giờ" },
    { value: "5-8", label: "5–8 giờ" }, { value: "8-plus", label: "Trên 8 giờ" },
  ]},
  { id: "package", type: "single", title: "Bạn quan tâm gói nào?", options: [
    { value: "application", label: "Hồ sơ" }, { value: "portfolio", label: "Portfolio" },
    { value: "french", label: "Tiếng Pháp" }, { value: "premium", label: "Premium Mentorship" },
    { value: "unsure", label: "Cần được tư vấn" },
  ]},
  { id: "budget", type: "single", title: "Ngân sách dự kiến?", options: [
    { value: "under-10", label: "Dưới 10 triệu VNĐ" }, { value: "10-25", label: "10–25 triệu VNĐ" },
    { value: "25-50", label: "25–50 triệu VNĐ" }, { value: "50-plus", label: "Trên 50 triệu VNĐ" },
    { value: "unsure", label: "Chưa xác định" },
  ]},
  { id: "parent", type: "single", title: "Phụ huynh có tham gia quyết định không?", options: [
    { value: "yes", label: "Có, tham gia trực tiếp" }, { value: "discuss", label: "Có, cần trao đổi thêm" },
    { value: "no", label: "Không / học viên tự quyết định" },
  ]},
  { id: "support-time", type: "single", title: "Bạn mong muốn nhận hỗ trợ trong thời gian nào?", options: [
    { value: "now", label: "Ngay trong 1–2 tuần tới" }, { value: "month", label: "Trong 1 tháng tới" },
    { value: "quarter", label: "Trong 2–3 tháng tới" }, { value: "researching", label: "Đang tìm hiểu, chưa cần bắt đầu ngay" },
  ]},
];
