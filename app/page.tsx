import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card, DisclaimerBlock } from "@/components/ui";
import { getArticle } from "@/lib/articles";
import { mainPackages, addOns } from "@/lib/services";

const heroKpis: [string, string, string][] = [
  ["30+", "Học viên", "được mentor cá nhân hóa"],
  ["100+", "Hồ sơ & project", "đã được review (CV, Motivation Letter, Portfolio)"],
  ["10+", "Quốc gia", "trong chiến lược du học"],
  ["80%", "Học viên", "rõ hơn về ngành học & lộ trình"],
];

const strategyQuestions = [
  "Vì sao bạn chọn Pháp?",
  "Vì sao bạn chọn ngành này?",
  "Vì sao chương trình này phù hợp với bạn?",
  "Bạn đã chuẩn bị gì cho ngành học?",
  "Kế hoạch học tập và nghề nghiệp của bạn có thực tế không?",
  "Hồ sơ có nhất quán giữa CV, motivation letter, Campus France và visa không?",
];

const audiences = [
  {
    title: "Học sinh ngành CNTT / Data / AI",
    text: "Dành cho bạn muốn học Computer Science, Data Science, AI, Machine Learning, Software Engineering, Cybersecurity hoặc Information Systems.",
  },
  {
    title: "Sinh viên Engineering / École d’ingénieur",
    text: "Hỗ trợ chọn chương trình kỹ thuật, xây dựng hồ sơ học thuật, motivation letter và định hướng nghề nghiệp.",
  },
  {
    title: "Ứng viên Business / Finance / Analytics",
    text: "Dành cho các bạn muốn học Business Analytics, Finance, Management, Supply Chain, FinTech hoặc các ngành giao thoa giữa business và công nghệ.",
  },
  {
    title: "Hồ sơ chưa rõ ngành / muốn đổi ngành",
    text: "Hỗ trợ phân tích background, tìm hướng đi hợp lý và xây dựng câu chuyện chuyển ngành thuyết phục.",
  },
  {
    title: "Cần chuẩn bị Campus France / visa",
    text: "Hỗ trợ chuẩn bị câu trả lời, giấy tờ và logic hồ sơ để tránh mâu thuẫn khi phỏng vấn.",
  },
];

const packagesPreview = [
  ...mainPackages.map((p) => ({ name: p.title, for: p.who, href: p.href, featured: !!p.featured })),
  {
    name: "Xây Portfolio",
    for: "Xây project data/AI thực tế làm bằng chứng cho hồ sơ du học và xin việc.",
    href: "/ai-data-portfolio",
    featured: false,
  },
  {
    name: "Tìm internship / việc làm tại Pháp",
    for: "Hồ sơ, chiến lược ứng tuyển và luyện phỏng vấn để tìm stage hoặc việc làm tại Pháp.",
    href: "/training-tim-viec-thuc-tap",
    featured: false,
  },
  {
    name: "Học tiếng Pháp",
    for: "Lộ trình A0–B2 theo tình huống thật, luyện nói cho Campus France.",
    href: "/tieng-phap",
    featured: false,
  },
  ...addOns.map((a) => ({ name: a.name, for: a.price, href: a.href, featured: false })),
];

const processSteps = [
  ["Tư vấn ban đầu", "Hiểu mục tiêu, ngành học, tình trạng hồ sơ, ngân sách và timeline."],
  ["Phân tích background", "Đánh giá học lực, kinh nghiệm, kỹ năng, ngoại ngữ, điểm mạnh/yếu."],
  ["Xây chiến lược hồ sơ", "Xác định ngành, loại trường, chương trình, định hướng nghề nghiệp và câu chuyện chính."],
  ["Chuẩn bị tài liệu", "CV, motivation letter, checklist giấy tờ, kế hoạch nộp hồ sơ."],
  ["Campus France / Études en France", "Hướng dẫn logic hồ sơ, câu trả lời và chuẩn bị phỏng vấn."],
  ["Visa & trước khi đi", "Hồ sơ visa, checklist tài chính, nhà ở, bảo hiểm và các bước trước khi sang Pháp."],
];

const whyUs = [
  {
    title: "Chuyên sâu, không đại trà",
    text: "Chúng tôi không xử lý hồ sơ theo một mẫu duy nhất. Mỗi hồ sơ cần một chiến lược riêng.",
  },
  {
    title: "Hiểu ngành học và career path",
    text: "Đặc biệt với CNTT, Data, AI, Engineering và Business, chúng tôi giúp bạn giải thích lựa chọn ngành một cách hợp lý.",
  },
  {
    title: "Hồ sơ có logic",
    text: "CV, motivation letter, Campus France và visa cần kể cùng một câu chuyện.",
  },
  {
    title: "Đồng hành có hệ thống",
    text: "Bạn biết mình cần làm gì, vào lúc nào, và vì sao điều đó quan trọng.",
  },
];

const faqs: [string, string][] = [
  [
    "Tôi chưa biết chọn ngành, có tư vấn được không?",
    "Có. Chúng tôi bắt đầu bằng việc phân tích background, sở thích, năng lực, mục tiêu nghề nghiệp và ngân sách để đề xuất hướng đi phù hợp.",
  ],
  [
    "Chương trình có chỉ dành cho ngành CNTT không?",
    "Không. Chúng tôi chuyên sâu về CNTT, Data, AI, Engineering và Business, nhưng vẫn nhận các ngành khác nếu hồ sơ có thể xây dựng chiến lược rõ ràng.",
  ],
  [
    "Có cam kết đậu visa không?",
    "Không. Quyết định thuộc về trường, Campus France và lãnh sự. Chúng tôi không cam kết kết quả, nhưng cam kết giúp hồ sơ được chuẩn bị logic, nhất quán và chuyên nghiệp.",
  ],
  [
    "Tôi có thể chỉ nhờ review motivation letter không?",
    "Có. Nếu bạn đã có sẵn hồ sơ, bạn có thể chọn gói Review hồ sơ.",
  ],
  [
    "Nên bắt đầu chuẩn bị hồ sơ trước bao lâu?",
    "Lý tưởng là 6–12 tháng trước kỳ nhập học. Với hồ sơ cần học bổng hoặc trường cạnh tranh, nên chuẩn bị sớm hơn.",
  ],
  [
    "Có hỗ trợ Campus France và visa không?",
    "Có. Chúng tôi hỗ trợ chuẩn bị logic hồ sơ, câu trả lời và luyện phỏng vấn Campus France, cùng checklist hồ sơ visa. Việc cấp visa phụ thuộc vào lãnh sự và hồ sơ của từng ứng viên.",
  ],
];

const blogSlugs = [
  "du-hoc-phap-khong-chi-la-nop-ho-so",
  "portfolio-master-data-ai-phap",
  "campus-france-hoi-gi",
  "hoc-o-paris-hay-thanh-pho-khac",
  "vi-sao-nen-chuan-bi-ho-so-som",
  "nuoc-phap-khong-chi-co-paris",
];

export default function HomePage() {
  const posts = blogSlugs.map(getArticle).filter((a) => a !== undefined);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <Section className="pb-10 pt-6 md:pt-10">
          <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-[#E6ECF5] bg-white shadow-[0_8px_32px_rgba(15,35,72,.06)]">
            <div className="grid items-center gap-10 px-6 py-10 md:px-10 md:py-12 lg:grid-cols-2 lg:gap-14 lg:px-14 lg:py-14">
              <div>
                <Overline>Mentor du học Pháp · Hồ sơ · Học bổng · Tech · Data · AI</Overline>
                <h1 className="mt-4 font-display text-[32px] font-semibold leading-[1.1] text-navy-800 md:text-[44px] lg:text-[52px]">
                  Du học Pháp không chỉ là nộp hồ sơ —{" "}
                  <span className="text-blue-600">đó là một lộ trình cần chiến lược.</span>
                </h1>
                <p className="mt-6 max-w-xl text-[18px] leading-[1.7] text-slate-600">
                  Avenir France Scholar đồng hành cùng học sinh – sinh viên Việt Nam từ định hướng
                  ngành, chọn trường, xây dựng hồ sơ, học bổng đến Campus France, visa và chuẩn bị
                  cuộc sống tại Pháp.
                </p>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-slate-500">
                  Tập trung vào các nhóm ngành IT, AI, Data, Engineering, Finance và Business — với
                  mentor có trải nghiệm học tập và làm việc tại Pháp/châu Âu.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href="/dat-lich">Đặt lịch tư vấn</Button>
                  <Button href="/tu-van-ho-so" variant="secondary">Xem các gói chương trình</Button>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5">
                  {["Mentor tại Pháp", "Hồ sơ cá nhân hoá", "Học bổng & trường công", "Portfolio cho ngành Tech/Data/AI"].map((t) => (
                    <span key={t} className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <span className="h-1 w-1 rounded-full bg-gold-500" />
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 max-w-md text-[11px] leading-4 text-slate-400">
                  Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp
                  thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
                </p>
              </div>
              <div className="w-full overflow-hidden rounded-[28px] shadow-[0_12px_32px_rgba(15,35,72,.1)]">
                <Image
                  src="/home-hero-france-v2.png"
                  alt="Tư vấn lộ trình du học Pháp từ chọn ngành đến hồ sơ và visa"
                  width={1050}
                  height={1770}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="grid gap-3 px-6 pb-8 md:px-10 lg:grid-cols-3 lg:px-10">
              {[
                [
                  "Không làm hồ sơ đại trà",
                  "Tập trung vào hồ sơ có định hướng ngành rõ ràng, đặc biệt trong Công nghệ, Dữ liệu và AI.",
                ],
                [
                  "Mentor từ Pháp & châu Âu",
                  "Học viên được mentor bởi những người đã học tập, làm việc hoặc xây dựng sự nghiệp tại Pháp và châu Âu.",
                ],
                [
                  "Hồ sơ có câu chuyện",
                  "Giúp hồ sơ không chỉ đầy đủ về giấy tờ mà còn có portfolio thực tế, câu chuyện học tập – nghề nghiệp thuyết phục và phù hợp với thị trường quốc tế.",
                ],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-blue-100 bg-blue-50/65 p-5">
                  <h3 className="font-display text-lg font-semibold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>

            <div className="relative grid border-t border-[#EAECF0] bg-white/95 sm:grid-cols-2 lg:grid-cols-4">
              {heroKpis.map(([stat, label, sub]) => (
                <div key={`${stat}-${label}`} className="flex items-center gap-4 border-b border-r border-[#EAECF0] p-5 last:border-r-0 sm:p-6 lg:border-b-0">
                  <span className="font-display text-3xl font-semibold text-blue-600 md:text-4xl">{stat}</span>
                  <span className="leading-tight">
                    <span className="block font-semibold text-navy-800">{label}</span>
                    <span className="block text-xs leading-5 text-slate-500">{sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-6 text-slate-400">
            Số liệu dựa trên quá trình mentor &amp; hỗ trợ định hướng, xây dựng hồ sơ cho học viên/sinh viên ở nhiều nền tảng khác nhau.
          </p>
        </Section>

        {/* Vì sao cần chiến lược */}
        <Section bg="blue">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <Overline>Vì sao hồ sơ du học Pháp cần chiến lược?</Overline>
              <H2>Một hồ sơ tốt không chỉ là bộ giấy tờ đầy đủ.</H2>
              <p className="mt-4 text-slate-600">
                Nhiều bạn nghĩ du học Pháp chỉ là tìm trường, nộp giấy tờ và chờ kết quả. Nhưng một
                hồ sơ tốt cần trả lời được những câu hỏi này:
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {strategyQuestions.map((q, i) => (
                <div key={q} className="flex items-start gap-3 rounded-[12px] bg-white p-4 shadow-card">
                  <span className="font-display text-lg font-semibold text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[15px] leading-6 text-navy-800">{q}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-l-2 border-gold-500 pl-5 font-display text-lg italic leading-8 text-navy-800 md:text-xl">
              Một bộ hồ sơ mạnh không phải là bộ hồ sơ viết hay nhất, mà là bộ hồ sơ có logic rõ nhất.
            </p>
          </div>
        </Section>

        {/* Phù hợp với ai */}
        <Section id="phu-hop">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Overline>Chúng tôi phù hợp với ai?</Overline>
            <H2>Hồ sơ nào chúng tôi đồng hành tốt nhất</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <Card key={a.title}>
                <h3 className="text-[17px] font-semibold leading-6 text-navy-800">{a.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{a.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Chương trình preview */}
        <Section bg="paper">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Overline>Chương trình của chúng tôi</Overline>
            <H2>Đồng hành từ hồ sơ du học đến portfolio và tìm việc</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {packagesPreview.map((p) => (
              <Card
                key={p.name}
                className={`flex flex-col border-paper-200 ${p.featured ? "border-blue-600 ring-1 ring-blue-600" : ""}`}
              >
                {p.featured && (
                  <span className="mb-3 self-start rounded-full bg-[#F6EFDF] px-3 py-1 text-xs font-semibold text-[#8A6D2F]">
                    Chuyên sâu nhất
                  </span>
                )}
                <h3 className="text-lg font-semibold text-navy-800">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">{p.for}</p>
                <Link href={p.href} className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-500">
                  Xem chi tiết →
                </Link>
              </Card>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-600">
            Chúng tôi không cam kết đậu trường hoặc visa. Chúng tôi cam kết đồng hành để hồ sơ của bạn
            rõ ràng, nhất quán và được chuẩn bị tốt nhất có thể.
          </p>
          <div className="mt-6 text-center">
            <Button href="/chuong-trinh" variant="secondary">Xem đầy đủ các gói chương trình</Button>
          </div>
        </Section>

        {/* Quy trình */}
        <Section id="quy-trinh" bg="navy">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Overline onDark>Quy trình làm việc</Overline>
            <H2 onDark>Đồng hành có hệ thống, theo 6 bước</H2>
          </div>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map(([title, text], i) => (
              <li key={title} className="border-l border-white/15 pl-5">
                <p className="font-display text-3xl font-semibold text-blue-100/70">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-white/70">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Button href="/dat-lich" variant="onDark">Bắt đầu từ buổi tư vấn</Button>
          </div>
        </Section>

        {/* Vì sao chọn chúng tôi */}
        <Section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Overline>Vì sao chọn chúng tôi?</Overline>
            <H2>Chuyên sâu từng hồ sơ, không đại trà</H2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <Card key={w.title}>
                <div className="mb-3 h-0.5 w-8 bg-gold-500" />
                <h3 className="font-semibold text-navy-800">{w.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{w.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Blog */}
        <Section bg="paper">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <Overline>Blog / Kiến thức</Overline>
              <H2>Hiểu hệ thống Pháp trước khi apply</H2>
            </div>
            <Link href="/cam-nang" className="hidden shrink-0 font-semibold text-blue-600 hover:text-blue-500 sm:block">
              Xem tất cả →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((a) => (
              <Link
                key={a!.slug}
                href={`/cam-nang/${a!.slug}`}
                className="flex h-full flex-col rounded-[16px] border border-paper-200 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="self-start rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                  {a!.category}
                </span>
                <h3 className="mt-3 text-[16px] font-semibold leading-6 text-navy-800">{a!.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{a!.description}</p>
                <span className="mt-4 text-xs text-slate-400">Đọc {a!.readMinutes} phút</span>
              </Link>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section>
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <Overline>Câu hỏi thường gặp</Overline>
              <H2>Những điều bạn có thể đang băn khoăn</H2>
            </div>
            <div className="divide-y divide-[#EAECF0]">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between font-medium text-navy-800 [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="ml-4 shrink-0 text-blue-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-7 text-slate-600">{a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-slate-600">
              Còn câu hỏi khác?{" "}
              <Link href="/faq" className="font-semibold text-blue-600 hover:text-blue-500">
                Xem thêm trong FAQ →
              </Link>
            </p>
          </div>
        </Section>

        <DisclaimerBlock />

        {/* CTA cuối */}
        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Bạn muốn biết hồ sơ của mình nên đi theo hướng nào?</H2>
            <p className="mt-4 text-white/80">
              Đặt lịch tư vấn để được phân tích background, định hướng ngành/trường và lộ trình chuẩn
              bị hồ sơ du học Pháp.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <Button href="/dat-lich" variant="onDark">Đặt lịch tư vấn ngay</Button>
              <Link href="/kiem-tra-ho-so" className="text-sm text-blue-100 underline-offset-4 hover:underline">
                Chưa sẵn sàng? Kiểm tra hồ sơ miễn phí trong 3 phút
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
