export type MainPackage = {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  who: string;
  why: string[];
  compare?: { text: string; included: boolean }[];
  outcome: string;
  pricePre: string;
  pricePost: string;
  priceTotal: string;
  trust: string;
  cta: string;
  href: string;
  featured?: boolean;
  costEstimate?: string;
};

export const mainPackages: MainPackage[] = [
  {
    slug: "apply-phap",
    badge: "LỘ TRÌNH APPLY CƠ BẢN",
    title: "Standard",
    subtitle: "Hồ sơ rõ ràng, chọn trường có chiến lược",
    who: "Dành cho học viên muốn du học Pháp nhưng chưa chắc nên chọn ngành nào, trường nào, viết hồ sơ ra sao và chuẩn bị Campus France thế nào cho thuyết phục.",
    why: [
      "1 buổi nói chuyện với mentor trong ngành",
      "Sửa CV & motivation letter không giới hạn số vòng",
      "Chuẩn bị Campus France theo hồ sơ thật",
    ],
    compare: [
      { text: "Đồng hành bởi chuyên gia khách mời, giảng viên, diễn giả uy tín trong ngành và các mentor có trải nghiệm thực tế về học tập, văn hoá, đời sống tại Pháp.", included: true },
      { text: "Training Portfolio độc quyền cho các khối ngành kỹ thuật và finance.", included: true },
      { text: "Sửa CV & motivation letter không giới hạn số vòng", included: true },
      { text: "Xây bộ hồ sơ ứng tuyển cạnh tranh cho các trường nhóm 2", included: true },
      { text: "Các buổi giao lưu tiếng Pháp & văn hoá Pháp", included: true },
      { text: "Hỗ trợ làm hồ sơ Campus France", included: true },
      { text: "Hỗ trợ làm visa & giấy tờ sau admission", included: true },
      { text: "Hướng dẫn tìm nhà/ký túc xá/studio", included: true },
      { text: "Hướng dẫn xin hỗ trợ tiền nhà và tiền ăn", included: true },
      { text: "Mở tài khoản ngân hàng & bảo hiểm, SIM, transport", included: true },
      { text: "1 buổi Q&A về hành chính, chi phí và cuộc sống", included: true },
      { text: "Chiến lược học bổng cá nhân hóa", included: false },
      { text: "Ưu tiên lấy lịch phỏng vấn Campus France sớm", included: false },
      { text: "Hỗ trợ 30 ngày đầu tại Pháp", included: false },
    ],
    outcome:
      "Bạn nhận được một bộ hồ sơ apply có cấu trúc rõ ràng, danh sách chương trình phù hợp, CV & motivation letter được chỉnh kỹ, và bộ câu trả lời Campus France tự nhiên hơn.",
    pricePre: "9.985.000 VNĐ/học kì",
    pricePost: "7.900.000 VNĐ",
    priceTotal: "17.885.000 VNĐ",
    trust: "Chương trình kéo dài 24 tháng · Online 1:1 · Có hỗ trợ sau admission",
    cta: "Xem lộ trình Apply Pháp",
    href: "/services/apply-phap",
    costEstimate: "8.000–14.000€/năm",
  },
  {
    slug: "hoc-bong",
    badge: "PHÙ HỢP HỌC BỔNG / TRƯỜNG TOP",
    title: "Elite",
    subtitle: "Hồ sơ chiều sâu cho học bổng, grande école và chương trình chọn lọc",
    who: "Dành cho học viên muốn apply học bổng, grande école, master cạnh tranh hoặc các trường top tại Pháp.",
    why: [
      "Chiến lược học bổng cá nhân hóa",
      "Avis hồ sơ từ giáo viên hoặc mentor chuyên môn",
      "Chỉnh CV, motivation letter, study plan nhiều vòng",
    ],
    compare: [
      { text: "Đồng hành bởi chuyên gia khách mời, giảng viên, diễn giả uy tín trong ngành và các mentor có trải nghiệm thực tế về học tập, văn hoá, đời sống tại Pháp.", included: true },
      { text: "Training Portfolio độc quyền cho các khối ngành kỹ thuật và finance.", included: true },
      { text: "Sửa CV & motivation letter không giới hạn số vòng", included: true },
      { text: "Xây bộ hồ sơ ứng tuyển cạnh tranh cho các trường nhóm 1 và 2", included: true },
      { text: "Các buổi giao lưu tiếng Pháp & văn hoá Pháp", included: true },
      { text: "Hỗ trợ làm hồ sơ Campus France", included: true },
      { text: "Hỗ trợ làm visa & giấy tờ sau admission", included: true },
      { text: "Hướng dẫn tìm nhà/ký túc xá/studio", included: true },
      { text: "Hướng dẫn xin hỗ trợ tiền nhà và tiền ăn", included: true },
      { text: "Mở tài khoản ngân hàng & bảo hiểm, SIM, transport", included: true },
      { text: "Unlimited Q&A về hành chính, chi phí và cuộc sống", included: true },
      { text: "Chiến lược học bổng cá nhân hóa", included: true },
      { text: "Ưu tiên lấy lịch phỏng vấn Campus France sớm", included: true },
      { text: "Hỗ trợ 30 ngày đầu tại Pháp", included: true },
    ],
    outcome:
      "Bạn nhận được một chiến lược học bổng rõ ràng, câu chuyện hồ sơ nhất quán, tài liệu được chỉnh sâu và mock interview theo mục tiêu học bổng.",
    pricePre: "11.890.000 VNĐ/học kì",
    pricePost: "8.900.000 VNĐ",
    priceTotal: "26.900.000 VNĐ",
    trust: "Chương trình kéo dài 24 tháng · Online 1:1 · Có hỗ trợ sau admission",
    cta: "Xem lộ trình Học Bổng",
    href: "/services/hoc-bong",
    featured: true,
    costEstimate: "2.000–7.000€/năm",
  },
];

export type AddOn = {
  slug: string;
  name: string;
  price: string;
  href: string;
  badge: string;
  description: string;
  advisor?: string;
  items: string[];
  /** Subset of `items` to visually highlight as new/upgraded vs. the previous tier. */
  newItems?: string[];
  bestFor: string;
  note?: string;
  duration?: string;
  cta: string;
  featured?: boolean;
  costStamp?: string;
};

export const addOns: AddOn[] = [
  {
    slug: "danh-gia-lo-trinh-du-hoc-phap",
    name: "Buổi Đánh Giá Lộ Trình Du Học Pháp 1:1",
    price: "490.000 VNĐ",
    href: "/dat-lich",
    badge: "Đánh giá lộ trình",
    description: "Buổi đánh giá tổng quan hồ sơ và lộ trình du học Pháp, phù hợp nếu bạn muốn có cái nhìn rõ ràng trước khi đầu tư vào một gói chuyên sâu.",
    advisor: "Chuyên viên tư vấn AFS, đã được training theo framework của mentor/chuyên gia tại Pháp.",
    items: [
      "Phân tích hồ sơ hiện tại",
      "Xác định ngành/trường phù hợp",
      "Đánh giá khả năng vào trường công, học bổng, visa",
      "Xem budget, tiếng Pháp/tiếng Anh, timeline",
      "Gợi ý lộ trình 3–6–12 tháng",
    ],
    bestFor: "Phù hợp với học viên chưa chắc nên bắt đầu từ đâu và muốn có đánh giá tổng quan trước khi chọn gói phù hợp.",
    note: "Nếu đăng ký gói chính trong 7 ngày thì trừ toàn bộ phí này vào học phí.",
    duration: "45 phút",
    cta: "Đặt buổi đánh giá",
    featured: true,
  },
  {
    slug: "dinh-huong-nganh-voi-mentor",
    name: "Buổi định hướng ngành & lộ trình du học với mentor",
    price: "700.000 VNĐ",
    href: "/tu-van-ho-so#goi-dich-vu",
    badge: "Định hướng ngành",
    description:
      "Dành cho học viên còn phân vân ngành học, lộ trình du học, lựa chọn trường hoặc hướng phát triển nghề nghiệp tại Pháp.",
    items: [
      "Trao đổi trước để hiểu background, ngành học, mục tiêu và ngân sách",
      "60 phút tư vấn 1:1 với mentor",
      "Phân tích ngành phù hợp: IT, AI, Data, Engineering, Finance, Business",
      "Gợi ý lộ trình học, kỹ năng và portfolio/project nên chuẩn bị",
      "Định hướng lựa chọn giữa trường công, trường top, học bổng hoặc phương án an toàn hơn",
      "Mini report + lộ trình 6 tháng gửi sau buổi tư vấn",
    ],
    bestFor: "Phù hợp với học sinh/sinh viên chưa chắc nên chọn ngành nào, trường nào hoặc cần một lộ trình rõ hơn trước khi đầu tư hồ sơ.",
    duration: "60 phút",
    cta: "Đặt lịch với mentor",
  },
  {
    slug: "review-cv-motivation-letter",
    name: "Review CV & Motivation Letter",
    price: "2.990.000 VNĐ",
    href: "/tu-van-ho-so#goi-dich-vu",
    badge: "Review hồ sơ",
    description:
      "Dành cho học viên đã có bản nháp CV, Motivation Letter hoặc Portfolio và muốn chuyên gia phân tích kỹ trước khi nộp hồ sơ.",
    items: [
      "Chuyên gia xem và phân tích kĩ CV, Motivation Letter, Portfolio, thư giới thiệu trước buổi tư vấn",
      "Trao đổi qua email 1–2 lượt trước buổi tư vấn để làm rõ mục tiêu và câu hỏi chính",
      "60 phút tư vấn 1:1",
      "Gợi ý chỉnh sửa cấu trúc hồ sơ, điểm mạnh/yếu và câu chuyện cá nhân",
      "Định hướng cách làm CV/ML phù hợp với trường Pháp, học bổng hoặc Campus France",
      "Mini report tổng hợp nhận xét gửi sau buổi tư vấn",
    ],
    bestFor: "Phù hợp với học viên đã biết ngành/trường mục tiêu nhưng muốn hồ sơ thuyết phục và logic hơn.",
    duration: "60 phút",
    cta: "Đặt lịch review hồ sơ",
  },
];

export const campusFrancePackages: AddOn[] = [
  {
    slug: "campus-france-basic",
    name: "Essential",
    price: "14.900.000 VNĐ",
    href: "/goi-campus-france#campus-france-basic",
    badge: "Gói cơ bản",
    description:
      "Dành cho học viên cần chuẩn bị hồ sơ Campus France rõ ràng, luyện phỏng vấn cơ bản và nắm quy trình visa tổng quan sau admission.",
    items: [
      "Hướng dẫn chuẩn bị hồ sơ Campus France",
      "Tài liệu chuẩn bị phỏng vấn Campus France",
      "1 buổi chuẩn bị phỏng vấn Campus France",
      "Kiểm tra giấy tờ, timeline và thông tin khai hồ sơ",
      "Checklist visa sinh viên sau khi có admission",
      "Hướng dẫn tổng quan quy trình nộp visa",
    ],
    bestFor: "Phù hợp với học viên đã tự tin về định hướng trường/ngành và cần hỗ trợ trọng tâm phần Campus France.",
    note: "Không bao gồm: hỗ trợ visa chi tiết, nhà ở, CAF/CROUS và hỗ trợ 30 ngày đầu tại Pháp.",
    duration: "Trọn gói hỗ trợ",
    cta: "Đặt gói Essential",
  },
  {
    slug: "campus-france-plus",
    name: "Plus",
    price: "19.900.000 VNĐ",
    href: "/goi-campus-france#campus-france-plus",
    badge: "Gói nâng cao",
    description:
      "Dành cho học viên muốn được hỗ trợ sát hơn sau admission, đặc biệt ở phần hồ sơ visa sinh viên và lịch hẹn visa/TLS.",
    items: [
      "Tất cả quyền lợi trong gói Essential",
      "Hỗ trợ visa sinh viên chi tiết sau khi có admission",
      "Kiểm tra checklist giấy tờ visa",
      "Hướng dẫn điền, rà soát thông tin hồ sơ visa và đặt lịch visa/TLS",
      "Hỗ trợ xử lý nếu hồ sơ visa bị thiếu, sai hoặc cần bổ sung giấy tờ",
      "1 buổi rà soát cuối trước khi nộp hồ sơ visa",
    ],
    newItems: [
      "Hỗ trợ visa sinh viên chi tiết sau khi có admission",
      "Kiểm tra checklist giấy tờ visa",
      "Hướng dẫn điền, rà soát thông tin hồ sơ visa và đặt lịch visa/TLS",
      "Hỗ trợ xử lý nếu hồ sơ visa bị thiếu, sai hoặc cần bổ sung giấy tờ",
      "1 buổi rà soát cuối trước khi nộp hồ sơ visa",
    ],
    bestFor: "Phù hợp với học viên muốn được hỗ trợ sát sao phần visa thay vì chỉ hướng dẫn tổng quan.",
    note: "Không bao gồm: hỗ trợ tìm nhà, CAF/CROUS và hỗ trợ 30 ngày đầu tại Pháp.",
    duration: "Trọn gói hỗ trợ",
    cta: "Đặt gói Plus",
    featured: true,
  },
  {
    slug: "campus-france-arrival-support",
    name: "Premium",
    price: "29.900.000 VNĐ",
    href: "/goi-campus-france#campus-france-arrival-support",
    badge: "Gói Premium",
    description:
      "Dành cho học viên muốn được đồng hành từ Campus France, visa đến các bước ổn định cuộc sống trong tháng đầu tại Pháp.",
    items: [
      "Tất cả quyền lợi trong gói Plus",
      "Hướng dẫn tìm nhà, ký túc xá hoặc studio phù hợp với ngân sách",
      "Checklist giấy tờ thuê nhà và các điểm cần lưu ý trước khi ký hợp đồng",
      "Hướng dẫn các bước sau admission: nhà ở, SIM, ngân hàng, bảo hiểm, titre transport",
      "Hướng dẫn chuẩn bị hồ sơ xin CAF/CROUS hoặc các hỗ trợ chi phí sinh hoạt nếu phù hợp",
      "Hỗ trợ 30 ngày đầu tại Pháp qua email/WhatsApp",
      "Tối đa 2 buổi check-in online sau khi học viên sang Pháp",
      "Checklist cá nhân hóa cho các thủ tục cần hoàn thành trong tháng đầu tiên",
    ],
    newItems: [
      "Hướng dẫn tìm nhà, ký túc xá hoặc studio phù hợp với ngân sách",
      "Checklist giấy tờ thuê nhà và các điểm cần lưu ý trước khi ký hợp đồng",
      "Hướng dẫn các bước sau admission: nhà ở, SIM, ngân hàng, bảo hiểm, titre transport",
      "Hướng dẫn chuẩn bị hồ sơ xin CAF/CROUS hoặc các hỗ trợ chi phí sinh hoạt nếu phù hợp",
      "Hỗ trợ 30 ngày đầu tại Pháp qua email/WhatsApp",
      "Tối đa 2 buổi check-in online sau khi học viên sang Pháp",
      "Checklist cá nhân hóa cho các thủ tục cần hoàn thành trong tháng đầu tiên",
    ],
    bestFor: "Phù hợp với học viên đã có định hướng trường/ngành nhưng cần người đồng hành đến khi ổn định cuộc sống tại Pháp.",
    duration: "Trọn gói hỗ trợ",
    cta: "Đặt gói Premium",
    costStamp: "Giúp tối ưu chi phí từ 1.000–3.000 EUR/năm",
  },
];

export type PitchData = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  pageTitle: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroCta: string;
  trustPoints: string[];
  fitFor?: { title: string; text: string }[];
  problemTitle: string;
  problems: string[];
  differenceTitle: string;
  differenceSubtitle?: string;
  differences: { title: string; text: string; badge?: string; note?: string; highlight?: string; link?: { label: string; href: string } }[];
  includedPre: { title: string; badge?: string; items: string[] };
  includedPost: { title: string; badge?: string; items: string[] };
  timelineTitle: string;
  pricing: { title: string; total: string; pre: string; post: string; note: string; award?: string };
  pricingCta: string;
};

const postAdmissionSupport = [
  "Hỗ trợ làm visa & giấy tờ sau admission",
  "Hướng dẫn tìm nhà/ký túc xá/studio",
  "Hướng dẫn xin hỗ trợ tiền nhà và tiền ăn",
  "Mở tài khoản ngân hàng & bảo hiểm",
  "SIM, transport, chi phí ban đầu",
  "Hỗ trợ 30 ngày đầu tại Pháp",
  "Q&A về hành chính, chi phí và cuộc sống",
];

export const applyPhap: PitchData = {
  slug: "apply-phap",
  metaTitle: "Gói Apply Pháp Có Định Hướng Ngành — France Prep Academy",
  metaDescription:
    "Chọn đúng ngành/trường, xây hồ sơ apply có logic và luyện Campus France theo hồ sơ thật. Mentor trong ngành, sửa hồ sơ không giới hạn, hỗ trợ sau khi có admission.",
  eyebrow: "Standard Program",
  pageTitle: "Gói Apply Pháp Có Định Hướng Ngành",
  heroHeadline:
    "Không chỉ nộp hồ sơ. Bạn cần một lộ trình đủ rõ để trường và Campus France tin bạn.",
  heroSubtitle:
    "Mentor cá nhân hoá từ định hướng ngành, portfolio, motivation letter đến Campus France và kế hoạch sau admission — giúp bạn xây hồ sơ có chiến lược, có câu chuyện và có điểm khác biệt.",
  heroCta: "Đăng kí",
  trustPoints: ["Mentor trong ngành", "Sửa hồ sơ không giới hạn", "Chương trình kéo dài 24 tháng", "Hỗ trợ sau khi có admission"],
  fitFor: [
    {
      title: "Học sinh lớp 10–11",
      text: "Muốn chuẩn bị sớm để vào đại học tại Pháp, đặc biệt các chương trình giảng dạy bằng tiếng Pháp.",
    },
    {
      title: "Sinh viên muốn học Master tại Pháp",
      text: "Cần chọn chương trình thạc sĩ tiếng Anh hoặc tiếng Pháp phù hợp với hồ sơ và mục tiêu nghề nghiệp.",
    },
    {
      title: "Người muốn chuyển ngành",
      text: "Muốn xây lộ trình sang IT, AI, Data, Engineering, Finance hoặc Business bằng hồ sơ có định hướng rõ.",
    },
  ],
  problemTitle: "Vì sao bạn nên tham dự",
  problems: [
    "Muốn du học Pháp nhưng chưa biết bắt đầu từ đâu",
    "Sợ chi phí cao, chưa biết cách chọn trường công và xin hỗ trợ tài chính",
    "Chưa biết tiếng Pháp nên thiếu tự tin khi tìm hiểu lộ trình",
    "Profile còn mờ nhạt, chưa có lợi thế cạnh tranh",
    "Thiếu project, portfolio hoặc bằng chứng năng lực thực tế",
    "Lo phỏng vấn Campus France và câu hỏi về kế hoạch tương lai",
    "Rối trước thủ tục hành chính và thông tin tiếng Pháp trên website trường",
    "Không muốn giao hồ sơ cho dịch vụ đại trà, thiếu định hướng cá nhân",
  ],
  differenceTitle: "Vì sao gói này khác tư vấn hồ sơ thông thường?",
  differences: [
    {
      title: "Hồ sơ được đồng hành bởi người thật việc thật tại Pháp",
      text: "Mentor trực tiếp học tập và làm việc tại Pháp đồng hành cùng bạn, giúp định hướng ngành, xây dựng câu chuyện hồ sơ và chia sẻ kinh nghiệm thực tế mà sách vở không có.",
      link: { label: "Xem đội ngũ mentor", href: "/doi-ngu" },
    },
    {
      title: "Training độc quyền AFS AI/Data Portfolio tổ chức bởi Académie Innovatech de Paris",
      badge: "Trị giá 500 EUR",
      text: "Không chỉ nộp CV và điểm số. Bạn được hướng dẫn xây dựng project, GitHub/portfolio và bằng chứng năng lực để đưa vào hồ sơ, motivation letter và phỏng vấn.",
    },
    {
      title: "Giao lưu tiếng Pháp & văn hoá Pháp định kì",
      text: "Học viên được tham gia các buổi giao lưu định kì để làm quen tiếng Pháp ứng dụng, văn hóa học tập và tình huống giao tiếp thực tế.",
      note: "Đây là hoạt động giao lưu định kì, không thay thế một khóa học tiếng Pháp bài bản.",
      link: { label: "Xem chương trình tiếng Pháp", href: "/tieng-phap" },
    },
    {
      title: "Hồ sơ được review nhiều vòng đến khi sẵn sàng nộp",
      text: "CV, motivation letter, portfolio và câu trả lời phỏng vấn được chỉnh sửa nhiều vòng để đảm bảo hồ sơ rõ ràng, logic và đúng định hướng ngành. Bạn cũng được hướng dẫn cách dùng AI để brainstorm ý tưởng, xây dựng project, cải thiện hồ sơ và chuẩn bị phỏng vấn nhanh hơn.",
    },
    {
      title: "Nhận feedback từ chuyên gia khách mời",
      text: "Ngoài mentor chính, học viên được nhận thêm feedback từ các chuyên gia khách mời độc lập, là giảng viên, chuyên viên hoặc người đang làm việc tại các tập đoàn lớn.",
    },
    {
      title: "Tối ưu chi phí ăn ở với kinh nghiệm thực tế tại Pháp",
      text: "Sau khi có admission, bạn được hướng dẫn xin các hỗ trợ sinh hoạt tại Pháp dựa trên kinh nghiệm thực tế của mentor, giúp tiết kiệm lên tới hơn 3.000 EUR/năm.",
      highlight: "tiết kiệm lên tới hơn 3.000 EUR/năm",
      link: { label: "Đọc bài phân tích chi phí du học Pháp", href: "/cam-nang/du-hoc-phap-co-dat-khong" },
    },
  ],
  includedPre: {
    title: "Trước khi có kết quả",
    items: [
      "Diagnostic profile & mục tiêu",
      "Lên danh sách trường/chương trình phù hợp",
      "Xây bộ hồ sơ ứng tuyển cạnh tranh",
      "Mock interviews",
      "Theo dõi tiến độ trong 24 tháng",
    ],
  },
  includedPost: { title: "Sau khi có kết quả", items: postAdmissionSupport },
  timelineTitle: "Lộ trình đồng hành",
  pricing: {
    title: "Học phí",
    total: "17.885.000 VNĐ",
    pre: "9.985.000 VNĐ/học kì",
    post: "7.900.000 VNĐ",
    note: "Administrative fee là phí để AFS hỗ trợ học viên làm các thủ tục hành chính trước khi nhập học ở Pháp, chỉ phải thanh toán sau khi trúng tuyển.",
    award: "Học bổng thành tích: 500.000–2.000.000 VNĐ cho học viên có kết quả học tập tốt và hồ sơ đầu vào tiềm năng.",
  },
  pricingCta: "Bắt đầu đánh giá hồ sơ",
};

export const hocBong: PitchData = {
  slug: "hoc-bong",
  metaTitle: "Gói Elite — Học Bổng & Hồ Sơ Cạnh Tranh — France Prep Academy",
  metaDescription:
    "Chiến lược học bổng cá nhân hóa, ưu tiên hồ sơ trường nhóm 1, avis từ chuyên gia khách mời và mock interview theo đúng mục tiêu học bổng cho grande école, trường top tại Pháp.",
  eyebrow: "Elite Program",
  pageTitle: "Gói Elite — Học Bổng & Hồ Sơ Cạnh Tranh",
  heroHeadline:
    "Không chỉ nộp hồ sơ. Bạn cần một chiến lược đủ mạnh để cạnh tranh học bổng và trường top.",
  heroSubtitle:
    "Elite dành cho học viên nhắm tới học bổng, grande école và các chương trình chọn lọc tại Pháp — nơi hồ sơ đúng thôi chưa đủ, bạn cần một câu chuyện có chiều sâu và một chiến lược ứng tuyển rõ ràng.",
  heroCta: "Đăng kí tư vấn",
  trustPoints: [
    "Chiến lược học bổng cá nhân hóa",
    "Ưu tiên hồ sơ trường nhóm 1",
    "Avis từ chuyên gia khách mời",
    "Chương trình kéo dài 24 tháng",
  ],
  fitFor: [
    {
      title: "Học viên nhắm học bổng toàn phần/bán phần",
      text: "Muốn xây chiến lược apply học bổng rõ ràng thay vì nộp hồ sơ đại trà rồi chờ may mắn.",
    },
    {
      title: "Ứng viên grande école & chương trình chọn lọc",
      text: "Cần hồ sơ có chiều sâu, câu chuyện nhất quán để cạnh tranh với ứng viên quốc tế.",
    },
    {
      title: "Sinh viên nhắm tới nhóm trường top tại Pháp",
      text: "Đã có nền tảng học thuật tốt nhưng cần chiến lược định vị và cách trình bày hồ sơ sắc bén hơn.",
    },
    {
      title: "Học viên muốn nâng cấp từ hồ sơ Standard",
      text: "Đã có hồ sơ cơ bản nhưng muốn đầu tư thêm để tăng khả năng trúng tuyển học bổng và trường top.",
    },
  ],
  problemTitle: "Khi mục tiêu là học bổng hoặc trường top, hồ sơ đúng thôi chưa đủ",
  problems: [
    "Hồ sơ đủ điều kiện nhưng chưa đủ nổi bật để cạnh tranh học bổng",
    "Chưa có chiến lược rõ ràng để chọn học bổng/trường phù hợp với profile",
    "CV và motivation letter chưa thể hiện được chiều sâu và câu chuyện cá nhân",
    "Thiếu project/portfolio đủ thuyết phục để làm bằng chứng năng lực",
    "Chưa có ai trong ngành đọc và góp ý thẳng thắn cho hồ sơ",
    "Lo lắng khi phải cạnh tranh với ứng viên quốc tế có hồ sơ mạnh",
    "Chưa biết cách trả lời phỏng vấn học bổng một cách thuyết phục",
    "Sợ bỏ lỡ thời gian vàng vì không có lộ trình ứng tuyển cụ thể",
  ],
  differenceTitle: "Elite khác Standard ở đâu?",
  differenceSubtitle:
    "Standard giúp bạn xây một bộ hồ sơ rõ ràng, đúng hướng và có nền tảng mạnh. Elite đi xa hơn: xây chiến lược cạnh tranh cho học bổng, grande école, trường top và chương trình chọn lọc.",
  differences: [
    {
      title: "Chiến lược học bổng cá nhân hóa",
      text: "Không chọn học bổng đại trà. Elite giúp bạn mapping học bổng, grande école và trường phù hợp với đúng profile và mức độ cạnh tranh.",
    },
    {
      title: "Ưu tiên hồ sơ nhóm trường top",
      text: "Được ưu tiên xây dựng hồ sơ ứng tuyển cho các trường nhóm 1, thay vì chỉ giới hạn ở nhóm trường phổ biến.",
    },
    {
      title: "Avis từ chuyên gia khách mời & giáo viên",
      text: "Hồ sơ được nhận xét độc lập từ người có chuyên môn để phát hiện điểm yếu trước khi nộp, không chỉ dừng ở góp ý của một mentor.",
    },
    {
      title: "Luyện phỏng vấn theo đúng mục tiêu học bổng",
      text: "Không luyện theo câu hỏi mẫu chung chung — mock interview được thiết kế riêng theo học bổng và trường bạn nhắm tới.",
    },
    {
      title: "Ưu tiên lấy lịch phỏng vấn Campus France sớm",
      text: "Được hỗ trợ chủ động hơn trong giai đoạn đặt lịch, giảm rủi ro bị động khi vào mùa cao điểm.",
    },
    {
      title: "Đồng hành sát sao hơn trong 30 ngày đầu tại Pháp",
      text: "Ngoài hỗ trợ hành chính chuẩn, Elite đồng hành sát hơn trong giai đoạn ổn định đầu tiên tại Pháp.",
    },
  ],
  includedPre: {
    title: "Trước khi có kết quả",
    badge: "Chiến lược ứng tuyển",
    items: [
      "Đánh giá chuyên sâu profile & khoảng trống so với mục tiêu",
      "Mapping học bổng, grande école và trường mục tiêu",
      "Xây chiến lược ứng tuyển và personal narrative riêng",
      "Training AFS AI/Data Portfolio độc quyền",
      "Avis hồ sơ từ giáo viên/chuyên gia khách mời",
      "CV, motivation letter, study plan chỉnh sâu nhiều vòng",
      "Góp ý thư giới thiệu",
      "Mock interview theo học bổng/trường mục tiêu",
      "Theo dõi tiến độ trong suốt 24 tháng",
    ],
  },
  includedPost: {
    title: "Sau khi có kết quả",
    badge: "Ổn định tại Pháp",
    items: ["Ưu tiên lấy lịch phỏng vấn Campus France sớm", ...postAdmissionSupport],
  },
  timelineTitle: "Lộ trình Elite",
  pricing: {
    title: "Học phí",
    total: "26.900.000 VNĐ",
    pre: "11.890.000 VNĐ/học kì",
    post: "8.900.000 VNĐ",
    note: "Administrative fee là phí để AFS hỗ trợ học viên làm các thủ tục hành chính trước khi nhập học ở Pháp, chỉ thanh toán sau khi được nhận.",
  },
  pricingCta: "Đặt lịch tư vấn Elite",
};

export const eliteRoadmap: { time: string; label: string; items: string[] }[] = [
  {
    time: "2 năm trước khi ứng tuyển",
    label: "Định hướng chiến lược",
    items: [
      "Đánh giá chuyên sâu profile & mục tiêu học bổng",
      "Mapping học bổng, grande école và trường phù hợp",
      "Xác định điểm mạnh cần làm nổi bật",
      "Lên kế hoạch xây portfolio/project",
      "Giao lưu tiếng Pháp & văn hoá Pháp định kì",
    ],
  },
  {
    time: "1 năm trước khi ứng tuyển",
    label: "Xây hồ sơ có chiều sâu",
    items: [
      "Xây personal narrative nhất quán",
      "CV, motivation letter, study plan chuyên sâu",
      "Training Portfolio độc quyền AI / Data / IT / Finance",
      "Avis hồ sơ từ giáo viên/chuyên gia khách mời",
      "Sửa hồ sơ không giới hạn trong 24 tháng",
    ],
  },
  {
    time: "6 tháng trước khi ứng tuyển",
    label: "Sẵn sàng ứng tuyển",
    items: [
      "Rà soát toàn bộ hồ sơ trước khi nộp",
      "Chuẩn bị giấy tờ đúng chuẩn học bổng/trường",
      "Mock interview theo mục tiêu thật",
      "Chuẩn bị câu trả lời về kế hoạch sau tốt nghiệp",
      "Feedback cá nhân hóa từ mentor",
    ],
  },
  {
    time: "Campus France & nộp hồ sơ",
    label: "Trong khi ứng tuyển",
    items: [
      "Hỗ trợ hồ sơ Campus France",
      "Ưu tiên lấy lịch phỏng vấn Campus France sớm",
      "Rà soát lần cuối trước khi submit",
      "Giải đáp thắc mắc trong lúc chờ kết quả",
      "Chuẩn bị tâm lý và phương án dự phòng",
    ],
  },
  {
    time: "Sau khi có kết quả",
    label: "Chuẩn bị sang Pháp",
    items: [
      "Hỗ trợ làm visa & giấy tờ sau admission",
      "Hướng dẫn tìm nhà/ký túc xá/studio",
      "Tối ưu chi phí ăn ở tại Pháp",
      "Mở tài khoản ngân hàng, bảo hiểm, SIM, transport",
      "Đồng hành 30 ngày đầu tại Pháp",
    ],
  },
];

export const standardFoundationCards: { title: string; text: string; badge?: string }[] = [
  {
    title: "Mentor & chuyên gia tại Pháp",
    text: "Hồ sơ được đồng hành bởi người hiểu hệ thống giáo dục Pháp, cách chọn ngành, chọn trường và chuẩn bị hồ sơ theo logic thực tế.",
    badge: "Mentor tại Pháp",
  },
  {
    title: "Sửa hồ sơ không giới hạn 24 tháng",
    text: "CV, motivation letter, portfolio và câu trả lời phỏng vấn được review nhiều vòng cho đến khi hồ sơ đủ rõ, đủ logic và đủ thuyết phục.",
  },
  {
    title: "Training Portfolio độc quyền",
    text: "Điểm mạnh của hồ sơ không chỉ nằm ở bảng điểm. Một GitHub/portfolio được xây dựng đúng cách có thể giúp học sinh thể hiện năng lực thực hành, tư duy giải quyết vấn đề và sự phù hợp với ngành AI/Data/IT — đặc biệt khi ứng tuyển các chương trình cạnh tranh.",
    badge: "Portfolio độc quyền",
  },
  {
    title: "Giao lưu tiếng Pháp & văn hoá Pháp",
    text: "Không chỉ học hồ sơ, học viên được tiếp xúc định kì với tiếng Pháp, văn hoá học tập và đời sống tại Pháp để chuẩn bị thực tế hơn.",
  },
  {
    title: "Tối ưu chi phí ăn ở tại Pháp",
    text: "Học viên được hướng dẫn dựa trên kinh nghiệm thực tế về nhà ở, hỗ trợ tiền nhà, chi phí ăn uống và các bước ổn định ban đầu tại Pháp.",
  },
];

export const eliteComparison = {
  standard: {
    title: "Standard giúp bạn có nền tảng vững",
    items: [
      "Mentor & chuyên gia tại Pháp",
      "Sửa hồ sơ không giới hạn 24 tháng",
      "Training Portfolio AI / Data / IT / Finance",
      "Giao lưu tiếng Pháp & văn hoá Pháp định kì",
      "Tối ưu chi phí ăn ở tại Pháp",
    ],
  },
  elite: {
    title: "Elite giúp bạn cạnh tranh ở mục tiêu cao hơn",
    items: [
      "Chiến lược học bổng cá nhân hóa",
      "Candidate positioning",
      "Hồ sơ cho grande école / trường top",
      "Feedback từ mentor/chuyên gia khách mời",
      "Mock interview cấp độ khó",
      "Chiến lược portfolio theo từng ngành",
    ],
  },
};

export type ProcessBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };
export type ProcessStep = { title: string; summary?: string; body: ProcessBlock[] };

export const mentoringProcess: ProcessStep[] = [
  {
    title: "Khởi động hồ sơ & xác định mục tiêu",
    summary: "Chia sẻ mục tiêu, ngành học, trường/học bổng và tình trạng hồ sơ hiện tại.",
    body: [
      { type: "ul", items: ["Chọn gói mentor phù hợp", "Điền form về ngành học, trường/học bổng mục tiêu, GPA, CV, project và khó khăn hiện tại", "Hoàn tất thanh toán chương trình"] },
    ],
  },
  {
    title: "Ghép mentor theo ngành & mục tiêu",
    summary: "Kết nối với mentor phù hợp để theo sát lộ trình apply.",
    body: [
      { type: "ul", items: ["Rà soát mục tiêu, ngành học và tình trạng hồ sơ", "Chọn mentor phù hợp với ngành, học bổng hoặc định hướng nghề nghiệp", "Xác định điểm mạnh cần làm nổi bật trong hồ sơ"] },
    ],
  },
  {
    title: "Chốt lịch buổi chiến lược đầu tiên",
    summary: "Thống nhất thời gian cho buổi gặp chiến lược đầu tiên.",
    body: [
      { type: "ul", items: ["Kết nối học viên với mentor", "Chọn khung giờ phù hợp", "Chuẩn bị tài liệu cần gửi trước buổi kick-off"] },
    ],
  },
  {
    title: "Đánh giá hồ sơ & định hướng cải thiện",
    summary: "Xác định điểm mạnh, điểm yếu và hướng cải thiện hồ sơ.",
    body: [
      { type: "ul", items: ["Nhìn nhanh điểm mạnh/yếu hiện tại", "Đánh giá độ phù hợp với ngành, trường hoặc học bổng mục tiêu", "Chốt các việc cần ưu tiên trong giai đoạn đầu"] },
    ],
  },
  {
    title: "Xây timeline apply cá nhân hóa",
    summary: "Lên kế hoạch apply, deadline, study plan và thứ tự ưu tiên theo từng mục tiêu.",
    body: [
      { type: "ul", items: ["Timeline chuẩn bị hồ sơ", "Danh sách tài liệu cần hoàn thiện", "Chiến lược chọn trường/chương trình/học bổng", "Kế hoạch viết CV, motivation letter và study plan"] },
    ],
  },
  {
    title: "Xây bộ hồ sơ ứng tuyển cạnh tranh",
    summary: "Hoàn thiện CV, motivation letter và tài liệu ứng tuyển.",
    body: [
      { type: "ul", items: ["CV học thuật/ứng tuyển", "Motivation letter hoặc personal statement", "Study plan/research plan nếu cần", "Thư giới thiệu và câu trả lời trong form", "Cách đưa project/portfolio vào hồ sơ tự nhiên"] },
    ],
  },
  {
    title: "Chuẩn bị giấy tờ đúng chuẩn trường/học bổng",
    summary: "Chuẩn bị bảng điểm, bằng cấp, dịch thuật và hợp pháp hóa nếu cần.",
    body: [
      { type: "ul", items: ["Bảng điểm, bằng cấp, giấy chứng nhận", "Dịch thuật/công chứng nếu cần", "Hợp pháp hóa hoặc chứng thực theo yêu cầu", "Sắp xếp file theo guideline của trường/học bổng"] },
    ],
  },
  {
    title: "Build Portfolio tạo điểm khác biệt",
    summary: "Xây project thực tế, portfolio/GitHub và cách đưa vào hồ sơ theo chương trình độc quyền của Académie Innovatech de Paris.",
    body: [
      { type: "ul", items: ["Chọn track và project phù hợp với hồ sơ", "Học lập trình Python, Data và SQL để xây project thực tế", "Hoàn thiện GitHub/portfolio", "Biết đưa project vào CV, motivation letter và phỏng vấn"] },
    ],
  },
  {
    title: "Review hồ sơ không giới hạn",
    summary: "Chỉnh sửa nhiều vòng để hồ sơ logic, nhất quán và có câu chuyện riêng.",
    body: [
      { type: "ul", items: ["Góp ý nội dung và cấu trúc", "Làm rõ câu chuyện cá nhân", "Kiểm tra sự nhất quán giữa CV, motivation letter và study plan"] },
    ],
  },
  {
    title: "Biến hồ sơ thành câu chuyện thuyết phục",
    summary:
      "Giúp học viên biết cách giải thích lựa chọn ngành, trường, mục tiêu nghề nghiệp và kế hoạch sau tốt nghiệp một cách logic, tự nhiên và thuyết phục.",
    body: [
      { type: "ul", items: ["Câu hỏi về bản thân, ngành học và lý do chọn Pháp", "Cách nói về điểm yếu/khoảng trống hồ sơ", "Cách kể project và portfolio", "Mock interview và feedback cá nhân hóa"] },
    ],
  },
  {
    title: "Nhận feedback từ chuyên gia khách mời",
    summary: "Có thêm góc nhìn chuyên sâu trước khi nộp hồ sơ.",
    body: [
      { type: "ul", items: ["Trao đổi 30 phút với chuyên gia phù hợp nếu cần", "Có thể là giảng viên, người trong ngành hoặc chuyên gia học thuật", "Giúp kiểm tra lại định hướng và tăng chiều sâu cho hồ sơ"] },
    ],
  },
  {
    title: "Rà soát cuối trước khi nộp hồ sơ",
    summary: "Kiểm tra lần cuối toàn bộ tài liệu trước khi submit.",
    body: [
      { type: "ul", items: ["Kiểm tra đủ tài liệu", "Đối chiếu guideline trường/học bổng", "Rà lỗi logic, trình bày và sự nhất quán", "Gợi ý chỉnh sửa cuối nếu cần"] },
    ],
  },
  {
    title: "Đồng hành đến khi hoàn tất ứng tuyển",
    summary: "Mentor tiếp tục giải đáp, góp ý và định hướng trong suốt chương trình.",
    body: [
      { type: "ul", items: ["Hỏi đáp về hồ sơ, chọn ngành, chọn trường và học bổng", "Góp ý trong quá trình hoàn thiện tài liệu", "Theo sát timeline để học viên không phải tự xoay xở một mình"] },
    ],
  },
];

export const applyPhapProcess: ProcessStep[] = mentoringProcess.map((step) => {
  if (step.title === "Khởi động hồ sơ & xác định mục tiêu") {
    return {
      ...step,
      summary: "Chia sẻ mục tiêu, ngành học, trường mục tiêu và tình trạng hồ sơ hiện tại.",
      body: [
        {
          type: "ul",
          items: [
            "Chọn gói mentor phù hợp",
            "Điền form về ngành học, trường mục tiêu, GPA, CV, project và khó khăn hiện tại",
            "Hoàn tất thanh toán chương trình",
          ],
        },
      ],
    };
  }

  if (step.title === "Ghép mentor theo ngành & mục tiêu") {
    return {
      ...step,
      body: [
        {
          type: "ul",
          items: [
            "Rà soát mục tiêu, ngành học và tình trạng hồ sơ",
            "Chọn mentor phù hợp với ngành hoặc định hướng nghề nghiệp",
            "Xác định điểm mạnh cần làm nổi bật trong hồ sơ",
          ],
        },
      ],
    };
  }

  if (step.title === "Đánh giá hồ sơ & định hướng cải thiện") {
    return {
      ...step,
      body: [
        {
          type: "ul",
          items: [
            "Nhìn nhanh điểm mạnh/yếu hiện tại",
            "Đánh giá độ phù hợp với ngành, trường hoặc chương trình mục tiêu",
            "Chốt các việc cần ưu tiên trong giai đoạn đầu",
          ],
        },
      ],
    };
  }

  if (step.title === "Xây timeline apply cá nhân hóa") {
    return {
      ...step,
      body: [
        {
          type: "ul",
          items: [
            "Timeline chuẩn bị hồ sơ",
            "Danh sách tài liệu cần hoàn thiện",
            "Chiến lược chọn trường/chương trình",
            "Kế hoạch viết CV, motivation letter và study plan",
          ],
        },
      ],
    };
  }

  if (step.title === "Chuẩn bị giấy tờ đúng chuẩn trường/học bổng") {
    return {
      ...step,
      title: "Chuẩn bị giấy tờ đúng chuẩn trường/chương trình",
      summary: "Chuẩn bị bảng điểm, bằng cấp, dịch thuật và hợp pháp hóa nếu cần.",
      body: [
        {
          type: "ul",
          items: [
            "Bảng điểm, bằng cấp, giấy chứng nhận",
            "Dịch thuật/công chứng nếu cần",
            "Hợp pháp hóa hoặc chứng thực theo yêu cầu",
            "Sắp xếp file theo guideline của trường/chương trình",
          ],
        },
      ],
    };
  }

  if (step.title === "Rà soát cuối trước khi nộp hồ sơ") {
    return {
      ...step,
      body: [
        {
          type: "ul",
          items: [
            "Kiểm tra đủ tài liệu",
            "Đối chiếu guideline trường/chương trình",
            "Rà lỗi logic, trình bày và sự nhất quán",
            "Gợi ý chỉnh sửa cuối nếu cần",
          ],
        },
      ],
    };
  }

  if (step.title === "Đồng hành đến khi hoàn tất ứng tuyển") {
    return {
      ...step,
      body: [
        {
          type: "ul",
          items: [
            "Hỏi đáp về hồ sơ, chọn ngành và chọn trường",
            "Góp ý trong quá trình hoàn thiện tài liệu",
            "Theo sát timeline để học viên không phải tự xoay xở một mình",
          ],
        },
      ],
    };
  }

  return step;
});

export function getPitch(slug: string) {
  return [applyPhap, hocBong].find((p) => p.slug === slug);
}
