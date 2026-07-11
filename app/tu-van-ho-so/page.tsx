import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tư vấn hồ sơ du học Pháp cá nhân hóa",
  description:
    "Ba chương trình đồng hành giúp bạn xây chiến lược học thuật, hồ sơ ứng tuyển và portfolio có chiều sâu — theo đúng nền tảng và mục tiêu của mình.",
};

const packages = [
  {
    number: "01",
    name: "Application Essentials",
    vietnameseName: "Hồ sơ ứng tuyển nền tảng",
    title: "Hồ sơ rõ ràng, có chiến lược",
    who: "Bạn đã tương đối hiểu mình muốn học gì và cần một quy trình chuyên nghiệp để chọn chương trình, sắp xếp hồ sơ và trình bày định hướng.",
    outcome: "Một bộ hồ sơ có cấu trúc rõ, các tài liệu nhất quán và kế hoạch ứng tuyển phù hợp với profile hiện tại.",
    features: [
      "Đánh giá profile và mục tiêu ban đầu",
      "Tư vấn ngành, trường và chương trình",
      "Danh sách chương trình theo mức ưu tiên",
      "Cải thiện CV học thuật",
      "Hướng dẫn cấu trúc motivation letter",
      "Chiến lược nộp hồ sơ và Campus France",
      "Chuẩn bị phỏng vấn cơ bản",
      "Timeline, checklist và review tổng thể",
    ],
    bestFor: [
      "Đã có định hướng ngành tương đối rõ",
      "Cần chiến lược và cấu trúc, không chỉ hỗ trợ giấy tờ",
      "Chưa cần xây portfolio chuyên sâu",
    ],
    cta: "Bắt đầu đánh giá hồ sơ",
  },
  {
    number: "02",
    name: "Tech Portfolio Accelerator",
    vietnameseName: "Portfolio IT · Data · AI",
    title: "Xây một project thật cho hồ sơ Tech",
    who: "Bạn ứng tuyển IT, Data, AI, Computer Science, Software Engineering hoặc Business Analytics nhưng profile còn thiếu bằng chứng thực tế.",
    outcome: "Một project vừa sức, được trình bày rõ trên GitHub, Notion hoặc portfolio và sử dụng nhất quán trong hồ sơ.",
    features: [
      "Đánh giá nền tảng kỹ thuật",
      "Chọn project phù hợp với ngành và trình độ",
      "Xác định phạm vi, dữ liệu và công cụ",
      "Coaching theo từng giai đoạn",
      "Review logic và mức độ hoàn thiện",
      "Viết mô tả project bằng Anh hoặc Pháp",
      "Tích hợp project vào CV và motivation letter",
      "Mock interview về project",
    ],
    bestFor: [
      "Muốn chuyển sang công nghệ hoặc dữ liệu",
      "Có kiến thức nhưng thiếu sản phẩm để chứng minh",
      "Cần nội dung cụ thể cho CV và phỏng vấn",
    ],
    cta: "Đánh giá ý tưởng project",
  },
  {
    number: "03",
    name: "Signature Application Mentorship",
    vietnameseName: "Mentoring hồ sơ chuyên sâu",
    title: "Đồng hành toàn diện, có chiều sâu",
    who: "Bạn cần xác định lại hướng đi, ứng tuyển chương trình cạnh tranh hoặc muốn toàn bộ hồ sơ kể một câu chuyện nhất quán.",
    outcome: "Một chiến lược toàn diện kết nối lựa chọn ngành, trường, CV, motivation letter, portfolio và phỏng vấn.",
    features: [
      "Đánh giá chuyên sâu profile và khoảng trống",
      "Chiến lược học thuật và định vị cá nhân",
      "Danh sách chương trình theo chiến lược",
      "Kế hoạch cải thiện profile",
      "CV và motivation letter chuyên sâu",
      "Portfolio hoặc project khi cần",
      "Campus France và phỏng vấn theo hồ sơ",
      "Theo dõi tiến độ, review trước khi nộp",
    ],
    bestFor: [
      "Ứng tuyển chương trình chọn lọc hoặc grande école",
      "Đang chuyển ngành hoặc cần xây lại định vị",
      "Muốn kết hợp chiến lược hồ sơ với portfolio",
    ],
    cta: "Đặt buổi trao đổi chiến lược",
    featured: true,
  },
];

const comparison = [
  ["Đánh giá profile", "Có", "Tập trung kỹ thuật", "Chuyên sâu"],
  ["Định hướng ngành & nghề nghiệp", "Cơ bản", "Chuyên sâu Tech", "Toàn diện"],
  ["Chọn trường & chương trình", "Có", "Không phải trọng tâm", "Theo chiến lược"],
  ["CV & motivation letter", "Cấu trúc và cải thiện", "Tích hợp project", "Review toàn diện"],
  ["Project / portfolio", "—", "Một project có coaching", "Có khi cần"],
  ["Campus France", "Có", "—", "Có"],
  ["Chuẩn bị phỏng vấn", "Cơ bản", "Trình bày project", "Theo từng hồ sơ"],
];

const frenchLevels = [
  {
    level: "A0–A2",
    name: "Nền tảng du học",
    who: "Người mới bắt đầu hoặc mới học rất ít, cần nền tảng để giao tiếp và tiếp tục lên B1.",
    goal: "Nắm phát âm, ngữ pháp và từ vựng cơ bản; giao tiếp trong những tình huống quen thuộc của đời sống sinh viên.",
    content: [
      "Phát âm, từ vựng đời sống và học tập",
      "Présent, futur proche, passé composé cơ bản",
      "Giới thiệu bản thân, hỏi đường, mua sắm, đặt lịch",
      "Viết email đơn giản và nghe hội thoại ngắn",
      "Luyện nói theo chủ đề du học",
    ],
    result: "Có thể giao tiếp cơ bản trong đời sống hằng ngày và có nền tảng để học tiếp lên B1.",
    cta: "Bắt đầu từ nền tảng",
  },
  {
    level: "B1",
    name: "Giao tiếp học thuật & Campus France",
    who: "Học viên đã có A2, đang chuẩn bị phỏng vấn hoặc muốn diễn đạt rõ hơn về kế hoạch du học.",
    goal: "Trình bày lý do chọn Pháp, ngành, trường và định hướng nghề nghiệp; tự tin hơn trong học tập và phỏng vấn.",
    content: [
      "Củng cố ngữ pháp và từ vựng B1",
      "Parcours, projet d’études, projet professionnel",
      "Luyện câu hỏi Campus France",
      "Viết email và đoạn trình bày mục tiêu học tập",
      "Mock interview bằng tiếng Pháp",
    ],
    result: "Có thể trình bày tương đối rõ về bản thân, ngành học, kế hoạch du học và định hướng nghề nghiệp.",
    cta: "Đánh giá trình độ B1",
    featured: true,
  },
  {
    level: "B2",
    name: "Hồ sơ, phỏng vấn & học tập",
    who: "Học viên B1/B1+ chuẩn bị vào licence, master, grande école hoặc chương trình bằng tiếng Pháp.",
    goal: "Diễn đạt có cấu trúc và thuyết phục; sử dụng tiếng Pháp tốt hơn trong hồ sơ, phỏng vấn và đại học.",
    content: [
      "Ngữ pháp nâng cao và từ vựng học thuật",
      "Luyện nói có lập luận theo hồ sơ",
      "Motivation và giới thiệu project bằng tiếng Pháp",
      "Đọc hiểu chương trình, yêu cầu tuyển sinh",
      "Correction cá nhân hóa bài nói và bài viết",
    ],
    result: "Tự tin hơn khi trình bày câu chuyện ứng tuyển và tham gia môi trường học tập bằng tiếng Pháp.",
    cta: "Xây lộ trình B2",
  },
];

const frenchFormats = [
  {
    name: "French for Campus France Interview",
    label: "Gói ngắn hạn",
    text: "Luyện tập trung cách trình bày bản thân, ngành học, trường và kế hoạch nghề nghiệp.",
    items: ["Bộ câu hỏi thường gặp", "Sửa phát âm và diễn đạt", "Mock interview", "Feedback cá nhân hóa"],
    result: "Một bộ câu trả lời có logic, tự nhiên và đúng với hồ sơ thật.",
    cta: "Luyện phỏng vấn Campus France",
  },
  {
    name: "French for Student Life in France",
    label: "Trước khi khởi hành",
    text: "Tiếng Pháp thực tế để xử lý những tình huống đầu tiên khi sống tại Pháp.",
    items: ["Nhà ở, ngân hàng, trường và CAF", "Email hành chính", "Sức khỏe và đi lại", "Tình huống khẩn cấp"],
    result: "Chủ động hơn trong giao tiếp và các thủ tục đời sống hằng ngày.",
    cta: "Chuẩn bị trước khi sang Pháp",
  },
  {
    name: "French + Application Package",
    label: "Lộ trình tích hợp",
    text: "Kết hợp phát triển tiếng Pháp với chiến lược hồ sơ trong cùng một lộ trình.",
    items: ["Tiếng Pháp theo level", "Chuẩn bị câu trả lời phỏng vấn", "CV và motivation letter", "Luyện nói về project và ngành học"],
    result: "Ngôn ngữ và hồ sơ cùng kể một câu chuyện ứng tuyển nhất quán.",
    cta: "Thiết kế lộ trình tích hợp",
  },
];

const frenchFaqs = [
  ["Mất bao lâu để lên A2, B1 hoặc B2?", "Thời gian phụ thuộc trình độ đầu vào, cường độ học và thời gian tự luyện. Sau đánh giá ban đầu, bạn sẽ nhận được một lộ trình thực tế; không có cam kết một mốc thời gian giống nhau cho mọi học viên."],
  ["Có cần biết tiếng Pháp trước không?", "Không nếu bạn bắt đầu ở lộ trình A0–A2. Với B1 và B2, chúng tôi sẽ đánh giá nền tảng trước để xếp mục tiêu và nội dung phù hợp."],
  ["Có học để thi DELF hoặc TCF không?", "Chương trình giúp phát triển năng lực ngôn ngữ cần thiết cho các kỳ thi, nhưng trọng tâm là sử dụng tiếng Pháp cho hồ sơ và du học. Nếu bạn có mục tiêu DELF/TCF cụ thể, lộ trình sẽ được điều chỉnh theo yêu cầu đó."],
  ["Học chương trình bằng tiếng Anh có cần tiếng Pháp không?", "Vẫn rất nên học. Tiếng Pháp cơ bản giúp bạn tìm nhà, làm thủ tục, khám bệnh, giao tiếp hằng ngày, hòa nhập và mở rộng cơ hội thực tập tại Pháp."],
  ["Có luyện phỏng vấn Campus France không?", "Có. Nội dung này nằm trong lộ trình B1, B2 và gói ngắn hạn French for Campus France Interview, với mock interview và feedback cá nhân hóa."],
];

const principles = [
  ["Chuẩn bị thật, trình bày trung thực", "Không tạo thành tích, không viết thay câu chuyện cá nhân và không làm project để học viên chỉ đứng tên."],
  ["Cá nhân hóa theo profile", "Ngành, trường, project và tiến độ được điều chỉnh theo nền tảng, ngân sách, thời gian và mục tiêu thực tế."],
  ["Không hứa hẹn quá mức", "Không cam kết đậu hay visa. Cam kết nằm ở phản hồi rõ ràng, chiến lược có cơ sở và chất lượng chuẩn bị."],
];

const faqs = [
  ["Chương trình có chỉ dành cho học sinh IT không?", "Không. Application Essentials và Signature Mentorship phù hợp với nhiều ngành. Tech Portfolio Accelerator được thiết kế riêng cho các ngành công nghệ, dữ liệu và ngành gần cần project thực tế."],
  ["Có cam kết đậu không?", "Không đơn vị nào có thể kiểm soát quyết định của trường hoặc cơ quan visa. Chúng tôi tập trung vào những phần bạn có thể chủ động: lựa chọn phù hợp, tài liệu, năng lực và sự nhất quán của hồ sơ."],
  ["Nếu em chưa biết mình muốn học ngành gì thì sao?", "Bạn nên bắt đầu bằng đánh giá profile và định hướng. Từ nền tảng, trải nghiệm, sở thích và mục tiêu nghề nghiệp, chúng ta sẽ thu hẹp các lựa chọn có cơ sở."],
  ["Gói portfolio có phải khóa học coding không?", "Không. Đây là coaching theo project. Bạn trực tiếp xây dựng và giải thích sản phẩm; mentor giúp chọn phạm vi, lập kế hoạch, review và trình bày project trong hồ sơ."],
  ["Phụ huynh có thể tham gia không?", "Có. Phụ huynh có thể tham gia trao đổi về lộ trình, ngân sách và các mốc quan trọng, trong khi học viên vẫn là người chủ động chuẩn bị hồ sơ."],
  ["Nên bắt đầu trước bao lâu?", "Lý tưởng là 6–12 tháng trước deadline, nhất là khi cần cải thiện ngoại ngữ, xây project hoặc điều chỉnh định hướng."],
];

function Check() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="relative overflow-hidden pb-20 md:pb-28">
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />
          <div className="relative mx-auto max-w-4xl text-center">
            <Overline>Tư vấn hồ sơ du học Pháp</Overline>
            <h1 className="font-display text-[38px] font-semibold leading-[1.18] text-navy-800 md:text-[58px]">
              Không chỉ hoàn thiện hồ sơ.
              <span className="block text-blue-600">Xây một hướng đi có logic.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-slate-600">
              Đồng hành cá nhân hóa để bạn lựa chọn chương trình phù hợp, xây câu chuyện ứng tuyển
              nhất quán và thể hiện năng lực bằng những bằng chứng thực tế.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/dat-lich">Đăng ký đánh giá ban đầu</Button>
              <Link href="#goi-dich-vu" className="px-5 py-3 text-sm font-semibold text-navy-800 hover:text-blue-600">
                Xem các chương trình ↓
              </Link>
            </div>
            <p className="mt-5 text-xs text-slate-400">Cá nhân hóa theo profile · Không hồ sơ mẫu · Trao đổi rõ trước khi bắt đầu</p>
          </div>
        </Section>

        <Section id="goi-dich-vu" bg="paper">
          <div className="mb-12 max-w-2xl">
            <Overline>Ba mức đồng hành</Overline>
            <H2>Chọn theo điều bạn đang thiếu</H2>
            <p className="mt-4 leading-7 text-slate-600">
              Không phải hồ sơ nào cũng cần chương trình dài nhất. Mỗi gói giải quyết một khoảng
              trống khác nhau trong quá trình ứng tuyển.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name} className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-card md:p-7 ${p.featured ? "border-blue-600 ring-1 ring-blue-600" : "border-paper-200"}`}>
                {p.featured && <span className="absolute right-5 top-5 rounded-full bg-[#F6EFDF] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">Toàn diện nhất</span>}
                <span className="font-display text-3xl text-blue-600/30">{p.number}</span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.08em] text-blue-600">{p.name}</p>
                <p className="mt-1 text-sm font-medium text-slate-500">{p.vietnameseName}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-8 text-navy-800">{p.title}</h2>
                <p className="mt-4 text-sm leading-6 text-slate-600">{p.who}</p>
                <div className="my-5 rounded-xl bg-blue-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600">Kết quả chính</p>
                  <p className="mt-1 text-sm leading-6 text-navy-800">{p.outcome}</p>
                </div>
                <ul className="flex-1 space-y-2.5">
                  {p.features.map((feature) => <li key={feature} className="flex gap-2 text-sm leading-6 text-slate-600"><Check />{feature}</li>)}
                </ul>
                <div className="mt-6 border-t border-[#EAECF0] pt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-navy-800">Phù hợp nhất với</p>
                  <ul className="mt-2 space-y-1.5">
                    {p.bestFor.map((item) => <li key={item} className="flex gap-2 text-[13px] leading-5 text-slate-500"><span className="text-gold-500">◆</span>{item}</li>)}
                  </ul>
                </div>
                <p className="mt-4 text-[10.5px] leading-4 text-slate-400">
                  Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
                </p>
                <Button href="/dat-lich" variant={p.featured ? "primary" : "secondary"} className="mt-4 w-full">{p.cta}</Button>
              </article>
            ))}
          </div>
        </Section>

        <Section id="tieng-phap" bg="paper" className="hidden">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Tiếng Pháp cho du học Pháp</Overline>
            <H2>Không chỉ học để đạt một trình độ. Học để sẵn sàng sống và học tập tại Pháp.</H2>
            <p className="mt-5 text-[16px] leading-8 text-slate-600">
              Tiếng Pháp học thuật và thực tế dành cho học sinh, sinh viên chuẩn bị du học:
              xây nền tảng ngôn ngữ, khả năng giao tiếp và sự tự tin cần thiết cho hồ sơ,
              phỏng vấn, lớp học và cuộc sống tại Pháp.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {frenchLevels.map((course) => (
              <article key={course.level} className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-card ${course.featured ? "border-blue-600 ring-1 ring-blue-600" : "border-paper-200"}`}>
                {course.featured && <span className="absolute right-5 top-5 rounded-full bg-[#F6EFDF] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">Phổ biến khi apply</span>}
                <span className="font-display text-[38px] font-semibold text-blue-600">{course.level}</span>
                <h3 className="mt-1 font-display text-xl font-semibold text-navy-800">{course.name}</h3>
                <div className="mt-5 space-y-4 text-sm leading-6">
                  <div><p className="font-semibold text-navy-800">Dành cho ai</p><p className="mt-1 text-slate-600">{course.who}</p></div>
                  <div><p className="font-semibold text-navy-800">Mục tiêu</p><p className="mt-1 text-slate-600">{course.goal}</p></div>
                  <div>
                    <p className="font-semibold text-navy-800">Nội dung học</p>
                    <ul className="mt-2 space-y-1.5">{course.content.map(item => <li key={item} className="flex gap-2 text-slate-600"><Check />{item}</li>)}</ul>
                  </div>
                </div>
                <div className="mt-5 flex-1 rounded-xl bg-blue-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600">Kết quả sau khóa</p>
                  <p className="mt-1 text-sm leading-6 text-navy-800">{course.result}</p>
                </div>
                <Button href="/dat-lich" variant={course.featured ? "primary" : "secondary"} className="mt-6 w-full">{course.cta}</Button>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <div className="max-w-2xl"><Overline>Format học theo nhu cầu</Overline><H2>Học đúng phần bạn sắp phải sử dụng</H2></div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {frenchFormats.map(format => (
                <article key={format.name} className="flex flex-col rounded-2xl border border-paper-200 bg-white p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600">{format.label}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-7 text-navy-800">{format.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{format.text}</p>
                  <ul className="mt-5 space-y-2">{format.items.map(item => <li key={item} className="flex gap-2 text-sm text-slate-600"><Check />{item}</li>)}</ul>
                  <div className="mt-5 flex-1 border-t border-paper-200 pt-4"><p className="text-xs font-semibold text-navy-800">Kết quả</p><p className="mt-1 text-sm leading-6 text-slate-600">{format.result}</p></div>
                  <Button href="/dat-lich" variant="secondary" className="mt-5 w-full">{format.cta}</Button>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <div className="text-center"><Overline>So sánh trình độ</Overline><H2>Chọn điểm bắt đầu phù hợp</H2></div>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-paper-200">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-navy-900 text-white"><tr><th className="p-4">Trình độ</th><th className="p-4">Điểm bắt đầu</th><th className="p-4">Trọng tâm</th><th className="p-4">Bạn sẽ làm được</th></tr></thead>
                <tbody>
                  <tr className="bg-white"><td className="border-t p-4 font-semibold text-blue-600">A0–A2</td><td className="border-t p-4 text-slate-600">Mới bắt đầu</td><td className="border-t p-4 text-slate-600">Nền tảng & đời sống</td><td className="border-t p-4 text-slate-600">Giao tiếp cơ bản, email đơn giản</td></tr>
                  <tr className="bg-blue-50/50"><td className="border-t p-4 font-semibold text-blue-600">B1</td><td className="border-t p-4 text-slate-600">Đã có A2</td><td className="border-t p-4 text-slate-600">Học thuật & Campus France</td><td className="border-t p-4 text-slate-600">Trình bày kế hoạch du học rõ ràng</td></tr>
                  <tr className="bg-white"><td className="border-t p-4 font-semibold text-blue-600">B2</td><td className="border-t p-4 text-slate-600">Đã có B1/B1+</td><td className="border-t p-4 text-slate-600">Lập luận & môi trường đại học</td><td className="border-t p-4 text-slate-600">Viết, nói thuyết phục và có cấu trúc</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="text-center"><Overline>FAQ tiếng Pháp</Overline><H2>Những câu hỏi trước khi bắt đầu</H2></div>
            <div className="mt-8 divide-y divide-paper-200 rounded-2xl border border-paper-200 bg-white px-5 md:px-7">
              {frenchFaqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-800">{q}<span className="text-xl font-normal text-blue-600 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{a}</p></details>)}
            </div>
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-5xl">
            <div className="text-center"><Overline>So sánh nhanh</Overline><H2>Điểm khác nhau giữa ba chương trình</H2></div>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-[#EAECF0]">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-navy-900 text-white">
                  <tr><th className="p-4 font-medium">Nội dung</th>{packages.map(p => <th key={p.name} className="p-4 font-medium">{p.name}</th>)}</tr>
                </thead>
                <tbody>{comparison.map((row, i) => <tr key={row[0]} className={i % 2 ? "bg-blue-50/50" : "bg-white"}>{row.map((cell, j) => <td key={`${row[0]}-${j}`} className={`border-t border-[#EAECF0] p-4 ${j === 0 ? "font-semibold text-navy-800" : "text-slate-600"}`}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-blue-50 p-6 sm:flex-row sm:items-center">
              <div><h3 className="font-semibold text-navy-800">Chưa chắc nên chọn gói nào?</h3><p className="mt-1 text-sm leading-6 text-slate-600">Buổi đánh giá ban đầu xác định bạn đang thiếu định hướng, cấu trúc hồ sơ, project hay một chiến lược toàn diện.</p></div>
              <Button href="/dat-lich" variant="secondary" className="shrink-0">Nhận đề xuất phù hợp</Button>
            </div>
          </div>
        </Section>

        <Section bg="blue">
          <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <Overline>Project không cần quá lớn</Overline>
              <H2>Một sản phẩm thật, được giải thích rõ.</H2>
              <p className="mt-4 leading-7 text-slate-600">
                Tech Portfolio Accelerator không phải khóa coding đại trà và mentor không làm
                project thay học viên. Bạn tự xây sản phẩm ở quy mô phù hợp, hiểu các quyết định
                của mình và có thể trình bày trung thực trong hồ sơ.
              </p>
              <Button href="/dat-lich" variant="secondary" className="mt-7">Trao đổi về project của bạn</Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["01", "Dashboard chi phí du học Pháp"],
                ["02", "App quản lý ngân sách sinh viên"],
                ["03", "Công cụ so sánh chương trình"],
                ["04", "Website portfolio cá nhân"],
                ["05", "Dashboard Business Analytics"],
                ["06", "Mini chatbot hỏi đáp du học Pháp"],
              ].map(([number, title]) => (
                <div key={title} className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4">
                  <span className="font-display text-lg text-blue-600/50">{number}</span>
                  <p className="text-sm font-medium text-navy-800">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section bg="navy">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><Overline onDark>Nguyên tắc đồng hành</Overline><H2 onDark>Một quy trình nghiêm túc bắt đầu từ sự trung thực.</H2></div>
            <div className="space-y-4">{principles.map(([title, text], i) => <div key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"><span className="font-display text-xl text-blue-100">0{i + 1}</span><div><h3 className="font-semibold text-white">{title}</h3><p className="mt-1 text-sm leading-6 text-white/70">{text}</p></div></div>)}</div>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-3xl">
            <div className="text-center"><Overline>Câu hỏi thường gặp</Overline><H2>Trước khi bạn bắt đầu</H2></div>
            <div className="mt-10 divide-y divide-paper-200 rounded-2xl border border-paper-200 bg-white px-5 md:px-7">
              {faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-800">{q}<span className="text-xl font-normal text-blue-600 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{a}</p></details>)}
            </div>
          </div>
        </Section>

        <Section>
          <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-[#16325E] px-6 py-12 text-center md:px-12 md:py-16">
            <Overline onDark>Bước đầu tiên</Overline>
            <H2 onDark>Bắt đầu từ việc hiểu hồ sơ hiện tại của bạn.</H2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">Gửi một vài thông tin về nền tảng, ngành quan tâm và thời gian dự kiến nộp. Bạn sẽ nhận được đề xuất rõ ràng về điểm nên ưu tiên và mức hỗ trợ phù hợp.</p>
            <Button href="/dat-lich" variant="onDark" className="mt-8">Đăng ký buổi đánh giá ban đầu</Button>
            <p className="mt-5 text-xs text-white/50">Không cam kết quá mức · Không áp dụng hồ sơ mẫu · Trao đổi rõ trước khi bắt đầu</p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
