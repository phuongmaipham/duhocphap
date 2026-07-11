import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card } from "@/components/ui";
import { LogoImg } from "@/components/logo-img";
import { AvatarImg, ProductImg } from "@/components/avis-image";
import { SessionPurchase } from "@/components/session-purchase";

export const metadata: Metadata = {
  title: "AI/Data Portfolio cho hồ sơ du học & xin việc — Data, AI, Business Analytics",
  description:
    "Xây project data/AI thực tế trong 8–12 tuần: Python, SQL, machine learning, GitHub portfolio. Dùng được cho cả hồ sơ apply du học và hồ sơ xin việc/thực tập tại Pháp.",
};

const kpis = [
  ["30+", "học viên được mentor cá nhân hoá", "Không học đại trà — mỗi bạn có một lộ trình riêng"],
  ["10+", "quốc gia trong chiến lược du học & sự nghiệp", "Mở rộng lựa chọn trường, ngành, học bổng và nơi ứng tuyển phù hợp"],
  ["3", "châu lục trong mạng lưới định hướng", "Góc nhìn quốc tế từ châu Âu, châu Á đến Bắc Mỹ"],
  ["80%", "học viên tìm được hướng đi phù hợp hơn", "Biết mình nên học hoặc ứng tuyển gì, vì sao, và cách kể câu chuyện hồ sơ"],
];

const mentorFoundation = {
  experience: [
    { name: "Société Générale", role: "Big Data Engineer", desc: "Xây dựng hạ tầng dữ liệu, phân tích định lượng và hệ thống giao dịch", logo: "/logos/societe-generale.svg" },
    { name: "TotalEnergies", role: "Gas & Power Developer", desc: "Phát triển công cụ giao dịch năng lượng, mô hình giá và hệ thống P&L thời gian thực", logo: "/logos/totalenergies.svg" },
    { name: "Trafigura", role: "Analytics / Systematic Lead Cross Commodities", desc: "Chiến lược định lượng cho dầu thô, khí tự nhiên và hệ thống giao dịch 24/7", logo: "/logos/trafigura.svg" },
    { name: "EPEX SPOT", role: "Power Market Certification", desc: "Hiểu sâu thị trường điện châu Âu và thực hành giao dịch thực tế", logo: "/logos/epex-spot.svg" },
  ],
  certProviders: [
    { name: "AWS", items: ["Cloud Practitioner", "Solutions Architect", "Developer"], logo: "/logos/aws.svg" },
    { name: "Microsoft Azure", items: ["Data Fundamentals", "AI Fundamentals"], logo: "/logos/azure.svg" },
    { name: "Google Cloud", items: ["Cloud Foundations"], logo: "/logos/google-cloud.svg" },
    { name: "MongoDB", items: ["Database Foundations"], logo: "/logos/mongodb.svg" },
    { name: "IBM", items: ["Data Science Foundations"], logo: "/logos/ibm.svg" },
  ],
  certFinance: ["Trader Certificate (EPEX SPOT)", "Duke University: Markets & Energetics", "CME Group: Crude Oil & Derivatives", "Bloomberg: Concepts in Financials | ESG", "Yale University: Markets & Financials"],
  certML: ["IBM Data Science (Coursera)", "Google: Big Data | ML | Digitalization", "Microsoft: AI Fundamentals", "Scalable ML | Signal Processing"],
  degrees: [
    { name: "Université Paris-Saclay", role: "Master Data Science", desc: "Chương trình Thạc sĩ danh giá hàng đầu nước Pháp trong lĩnh vực Data Science", logo: "/logos/paris-saclay.svg" },
    { name: "Télécom ParisTech", role: "Engineering Degree", desc: "Đào tạo kỹ sư tại trường lớn về công nghệ & kỹ thuật của Pháp", logo: "/logos/telecom-paris.svg" },
    { name: "King Mongkut's University of Technology Thonburi", role: "Engineering", desc: "Nền tảng kỹ thuật vững chắc tại một trong những trường hàng đầu Thái Lan", logo: "/logos/kmutt.svg" },
    { name: "Lawrence Sting School for the Gifted, VNU", role: "High School for the Gifted", desc: "Trường chuyên trực thuộc ĐHQG Hà Nội dành cho học sinh xuất sắc", logo: "/logos/lawrence-sting.svg" },
    { name: "ĐHQG TP.HCM", role: "Nền tảng học thuật chất lượng cao", desc: "Học tại hệ thống đại học công lập hàng đầu Việt Nam", logo: "/logos/dhqg-hcm.svg" },
  ],
  scholarship: { name: "Học bổng toàn phần Paris-Saclay", desc: "Học bổng danh giá cho bậc Thạc sĩ tại Pháp" },
  community: [
    { name: "IEEE Publication", role: "Tác giả bài báo Data Science", desc: "IEEE Conference on Information Technology, Thailand 2019", logo: "/logos/ieee.svg" },
    { name: "HEC Paris Community", role: "Tham gia cộng đồng & chia sẻ định hướng Data/Career", desc: "Kết nối sinh viên, alumni và chuyên gia trong lĩnh vực Data & Business", logo: "/logos/hec-paris.svg" },
    { name: "Study Abroad & Data Community", role: "Mentor cho học sinh, sinh viên định hướng quốc tế", desc: "Chia sẻ kinh nghiệm du học, xây dựng hồ sơ & phát triển sự nghiệp trong Data", logo: "/logos/community.svg" },
  ],
  techStack: [
    ["Kafka", "/logos/tech/kafka.svg"], ["Apache Spark", "/logos/tech/spark.svg"], ["Amazon ECS", "/logos/tech/ecs.svg"], ["Amazon EKS", "/logos/tech/eks.svg"], ["AWS S3", "/logos/tech/s3.svg"], ["Amazon Redshift", "/logos/tech/redshift.svg"], ["PostgreSQL", "/logos/tech/postgresql.svg"], ["Redis", "/logos/tech/redis.svg"], ["MongoDB", "/logos/tech/mongodb.svg"], ["FastAPI", "/logos/tech/fastapi.svg"], ["Python", "/logos/tech/python.svg"], ["SQL", "/logos/tech/sql.svg"], ["Git", "/logos/tech/git.svg"], ["Docker", "/logos/tech/docker.svg"],
  ] as [string, string][],
};

const curriculum = [
  ["Khám phá hướng đi & chọn project cá nhân", "Chọn track và project phù hợp với hồ sơ"],
  ["Python for Real Projects", "Nắm nền tảng Python đủ để xử lý dữ liệu"],
  ["Làm sạch dữ liệu thật", "Có dataset sạch cho project cá nhân"],
  ["Kể chuyện bằng biểu đồ", "Biết tạo chart/dashboard và rút insight"],
  ["SQL như trong doanh nghiệp", "Biết truy vấn và phân tích dữ liệu cơ bản"],
  ["AI Tools for Data & Productivity", "Biết dùng AI để phân tích dữ liệu, viết code nhanh hơn và tối ưu workflow"],
  ["Ứng dụng AI vào project cá nhân", "Biết dùng ChatGPT/AI để brainstorm, clean data, tạo insight và viết phần trình bày project"],
  ["Project Build Sprint", "Có bản đầu tiên của project cá nhân"],
  ["GitHub & Portfolio Polish", "Có repo/portfolio trình bày chuyên nghiệp"],
  ["CV, Motivation Letter & Interview Story", "Biết đưa project vào hồ sơ và phỏng vấn"],
];

const tracks = [
  ["Business Analytics", "Phân tích khách hàng, dashboard bán hàng"],
  ["Finance", "Danh mục đầu tư, rủi ro, biến động giá"],
  ["Energy", "Giá điện, nhu cầu năng lượng"],
  ["Marketing", "Campaign, customer segmentation"],
  ["Hospitality", "Booking, review, mùa vụ du lịch"],
  ["Supply Chain", "Tồn kho, dự báo nhu cầu"],
  ["AI / NLP", "Sentiment analysis, text classification"],
];

const avis = [
  {
    name: "Nguyễn Minh Anh",
    track: "Business Analytics",
    avatar: "/avis/avatars/minh-anh.jpg",
    rating: 5,
    quote:
      "Mentor giúp mình chọn đúng dataset và kể câu chuyện project rõ ràng. Nhờ vậy motivation letter của mình không còn chung chung nữa.",
    product: "/avis/products/minh-anh-dashboard.jpg",
    productLabel: "Dashboard phân tích khách hàng bán lẻ",
  },
  {
    name: "Trần Hoàng Nam",
    track: "AI / NLP",
    avatar: "/avis/avatars/hoang-nam.jpg",
    rating: 5,
    quote:
      "Mình chưa từng code trước đó, nhưng sau 10 tuần đã có project NLP hoàn chỉnh và tự tin nói về nó khi phỏng vấn với trường.",
    product: "/avis/products/hoang-nam-nlp.jpg",
    productLabel: "Ứng dụng phân loại cảm xúc bình luận",
  },
  {
    name: "Lê Bảo Ngọc",
    track: "Finance",
    avatar: "/avis/avatars/bao-ngoc.jpg",
    rating: 5,
    quote:
      "Portfolio giúp CV của mình nổi bật hẳn so với các bạn chỉ có bảng điểm. Mentor sửa kỹ từng phần trước khi đưa vào hồ sơ.",
    product: "/avis/products/bao-ngoc-portfolio.jpg",
    productLabel: "Mô hình dự báo biến động danh mục đầu tư",
  },
];

const sampleProjects = [
  ["01", "Dashboard chi phí du học Pháp"],
  ["02", "App quản lý ngân sách sinh viên"],
  ["03", "Công cụ so sánh chương trình"],
  ["04", "Website portfolio cá nhân"],
  ["05", "Dashboard Business Analytics"],
  ["06", "Mini chatbot hỏi đáp du học Pháp"],
];

const outputs = [
  "3 project cá nhân hoàn chỉnh",
  "1 GitHub/Notion/portfolio page",
  "Mô tả project bằng tiếng Anh hoặc tiếng Pháp",
  "Bullet points sẵn sàng đưa vào CV du học hoặc CV xin việc",
  "Đoạn project cho motivation letter hoặc thư ứng tuyển",
  "Câu trả lời phỏng vấn về project — cho cả Campus France lẫn nhà tuyển dụng",
  "Định hướng rõ hơn về ngành IT/Data/AI/Business Analytics",
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section bg="navy" className="relative overflow-hidden">
          <div className="absolute right-4 top-4 z-10 rounded-full bg-gold-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900 shadow-lg md:right-6">
            ✦ Gói Độc Quyền
          </div>
          <div className="mx-auto max-w-3xl text-center">
            <Overline onDark>AFS · Portfolio Program</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-white md:text-5xl md:leading-tight">
              AI/Data Portfolio cho hồ sơ du học &amp; xin việc
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-8 text-white/80">
              Đừng chỉ nộp bảng điểm hay CV trắng kinh nghiệm. Xây một project data/AI thực tế để hồ
              sơ của bạn có bằng chứng cụ thể — dùng được cho cả apply du học, phỏng vấn Campus
              France lẫn ứng tuyển thực tập/việc làm tại Pháp.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {["8–12 tuần", "Online live + self-study", "Beginner → Advanced", "Tiếng Việt + English materials"].map((c) => (
                <span key={c} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <SessionPurchase
                name="AI/Data Portfolio"
                price="4.900.000 – 8.900.000 VNĐ"
                duration="8–12 tuần"
                label="Đăng kí"
                preliminary
                requirePayment
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-white px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-white/90"
              />
              <Link href="/cam-nang/portfolio-master-data-ai-phap" className="text-sm font-medium text-blue-100 underline-offset-4 hover:underline">
                Nhận roadmap AI/Data portfolio →
              </Link>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-[10.5px] leading-4 text-white/40">
              Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
            {kpis.map(([stat, label, desc]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="font-display text-3xl font-semibold text-gold-500 md:text-4xl">{stat}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white">{label}</p>
                <p className="mt-1.5 text-xs leading-5 text-white/60">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Meet your mentor</Overline>
            <H2>Nền tảng học tập, làm việc & chuyên môn của mentor</H2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Kinh nghiệm thực chiến tại các tập đoàn quốc tế, chứng chỉ chuyên môn uy tín và nền tảng
              học thuật vững chắc — giúp học viên xây dựng project nổi bật và hồ sơ cạnh tranh.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-2">
            {/* 1. Kinh nghiệm làm việc */}
            <div className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card md:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-800"><span aria-hidden>💼</span> 1. Kinh nghiệm làm việc</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {mentorFoundation.experience.map((e) => (
                  <div key={e.name} className="rounded-xl bg-paper-50 p-4">
                    <LogoImg src={e.logo} alt={e.name} className="mb-2 h-7 w-auto object-contain" />
                    <p className="font-semibold text-navy-800">{e.name}</p>
                    <p className="mt-0.5 text-sm font-medium text-blue-600">{e.role}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Chứng chỉ chuyên môn */}
            <div className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card md:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-800"><span aria-hidden>🎖️</span> 2. Chứng chỉ chuyên môn</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {mentorFoundation.certProviders.map((c) => (
                  <div key={c.name}>
                    <LogoImg src={c.logo} alt={c.name} className="mb-1.5 h-7 w-auto object-contain" />
                    <p className="font-semibold text-navy-800">{c.name}</p>
                    <ul className="mt-1 space-y-0.5">{c.items.map((i) => <li key={i} className="text-xs leading-5 text-slate-500">• {i}</li>)}</ul>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-paper-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600">Chứng chỉ Tài chính & Giao dịch Hàng hóa</p>
                  <ul className="mt-2 space-y-1">{mentorFoundation.certFinance.map((i) => <li key={i} className="text-xs leading-5 text-slate-600">• {i}</li>)}</ul>
                </div>
                <div className="rounded-xl bg-paper-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600">Machine Learning & Data</p>
                  <ul className="mt-2 space-y-1">{mentorFoundation.certML.map((i) => <li key={i} className="text-xs leading-5 text-slate-600">• {i}</li>)}</ul>
                </div>
              </div>
            </div>

            {/* 3. Bằng cấp & Học bổng */}
            <div className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card md:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-800"><span aria-hidden>🎓</span> 3. Bằng cấp & Học bổng</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {mentorFoundation.degrees.map((d) => (
                  <div key={d.name} className="rounded-xl bg-paper-50 p-4">
                    <LogoImg src={d.logo} alt={d.name} className="mb-2 h-8 w-auto object-contain" />
                    <p className="font-semibold text-navy-800">{d.name}</p>
                    <p className="mt-0.5 text-sm font-medium text-blue-600">{d.role}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">{d.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-gold-500/50 bg-[#F9F3E6] p-4">
                <span aria-hidden className="text-lg">🏆</span>
                <div>
                  <p className="font-semibold text-navy-800">{mentorFoundation.scholarship.name}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">{mentorFoundation.scholarship.desc}</p>
                </div>
              </div>
            </div>

            {/* 4. Papers, Talks & Communities */}
            <div className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card md:p-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-800"><span aria-hidden>👥</span> 4. Papers, Talks & Communities</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {mentorFoundation.community.map((c) => (
                  <div key={c.name} className="rounded-xl bg-paper-50 p-4">
                    <LogoImg src={c.logo} alt={c.name} className="mb-2 h-7 w-auto object-contain" />
                    <p className="font-semibold text-navy-800">{c.name}</p>
                    <p className="mt-0.5 text-sm font-medium text-blue-600">{c.role}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto mt-5 max-w-6xl rounded-2xl border border-paper-200 bg-white p-5 shadow-card">
            <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400">Tech stack &amp; công cụ</p>
            <div className="flex flex-wrap justify-center gap-2">
              {mentorFoundation.techStack.map(([name, logo]) => (
                <span key={name} className="inline-flex items-center gap-1.5 rounded-lg border border-paper-200 bg-paper-50 px-3 py-1.5 text-xs font-semibold text-navy-800">
                  <LogoImg src={logo} alt={name} className="h-4 w-4 object-contain" />
                  {name}
                </span>
              ))}
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-6 text-slate-400">
            Logo và tên tổ chức chỉ dùng để minh hoạ nền tảng học tập/làm việc/chứng chỉ của mentor, không đại diện cho quan hệ hợp tác hay chứng thực chính thức.
          </p>
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <H2>Vì sao portfolio giúp hồ sơ mạnh hơn</H2>
            <p className="mt-4 text-slate-600">
              Portfolio trả lời một câu hỏi mà bảng điểm hay CV suông không trả lời được:{" "}
              <em>bạn có thật sự hiểu và làm được việc mình nói không?</em>
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="font-semibold text-navy-800">Thay lời nói bằng bằng chứng</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Thay vì “em thích Data Science vì ngành này có tương lai”, bạn nói: “sau khi làm
                project phân tích dữ liệu khách hàng, em nhận ra mình muốn học sâu hơn — hoặc làm
                việc — về analytics và machine learning.”
              </p>
            </Card>
            <Card>
              <h3 className="font-semibold text-navy-800">Câu chuyện cho hồ sơ &amp; phỏng vấn</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Bạn nói được cụ thể: dùng dữ liệu gì, xử lý vấn đề gì, học được gì — dù là phỏng vấn
                Campus France hay phỏng vấn xin việc/thực tập.
              </p>
            </Card>
            <Card>
              <h3 className="font-semibold text-navy-800">Lợi thế khi tìm stage/việc làm tại Pháp</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Trường Pháp yêu cầu stage (thực tập) và nhà tuyển dụng muốn thấy sản phẩm thật.
                GitHub portfolio giúp bạn cạnh tranh từ năm nhất đến khi đi làm.
              </p>
            </Card>
          </div>
          <p className="mt-6 text-center text-[13px] text-slate-400">
            Portfolio không thay thế bảng điểm, ngoại ngữ hay motivation letter — nó bổ sung bằng chứng.
          </p>
        </Section>

        <Section bg="blue" className="py-14">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Chương trình này có phù hợp với bạn?</Overline>
            <H2>Dành cho ai?</H2>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-8 text-slate-600">
              Dành cho học sinh, sinh viên muốn ứng tuyển các ngành IT, Data, AI, Business Analytics
              hoặc chuyển hướng sang nhóm ngành công nghệ, nhưng hồ sơ hiện tại còn thiếu project,
              thiếu portfolio hoặc chưa có câu chuyện học thuật đủ thuyết phục.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {["Hồ sơ còn mỏng", "Muốn chuyển ngành", "Chưa có project", "Muốn khám phá ngành", "Có học code nhưng chưa có portfolio", "Cần điểm nhấn cho CV", "Cần luyện phỏng vấn về project"].map((f) => (
                <span key={f} className="rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-navy-800 shadow-card">
                  {f}
                </span>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-xl rounded-[12px] border border-blue-100 bg-white p-4 text-sm leading-6 text-slate-600">
              <strong className="text-navy-800">Chưa từng code?</strong> Chương trình bắt đầu từ con
              số 0. Điều kiện duy nhất: 5–7 giờ mỗi tuần.
            </p>
          </div>
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <Overline>Curriculum project-based</Overline>
            <H2>Lộ trình 8 bước: từ nền tảng đến portfolio project</H2>
            <p className="mt-5 leading-7 text-slate-600">
              Chương trình không dạy IT theo kiểu lý thuyết đại trà. Mỗi module được thiết kế để
              giúp học viên từng bước xây dựng một project thật, phù hợp với ngành muốn ứng tuyển
              tại Pháp và có thể sử dụng trong CV, motivation letter hoặc phỏng vấn.
            </p>
          </div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#EAECF0] shadow-card">
            <div className="hidden grid-cols-[90px_1fr_1fr] bg-navy-900 text-sm font-semibold text-white md:grid">
              <div className="p-4">Module</div><div className="p-4">Nội dung</div><div className="p-4">Kết quả</div>
            </div>
            <ol className="divide-y divide-[#EAECF0] bg-white">
              {curriculum.map(([title, result], i) => (
                <li key={title} className="grid gap-3 p-5 md:grid-cols-[70px_1fr_1fr] md:items-center md:gap-5">
                  <span className="font-display text-2xl font-semibold text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-semibold text-navy-800">{title}</h3>
                  <p className="text-sm leading-6 text-slate-600">{result}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <H2>Chọn track theo ngành bạn apply</H2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map(([name, example]) => (
              <Card key={name} className="border-paper-200">
                <h3 className="font-semibold text-navy-800">{name}</h3>
                <p className="mt-1 text-sm text-slate-600">{example}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-2xl">
            <H2>Sau chương trình, học viên có gì?</H2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {outputs.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-[15px] text-slate-600">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-[#12805C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section bg="blue">
          <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <Overline>Project không cần quá lớn</Overline>
              <H2>Một sản phẩm thật, được giải thích rõ.</H2>
              <p className="mt-4 leading-7 text-slate-600">
                Chương trình không phải khóa coding đại trà và mentor không làm project thay học
                viên. Bạn tự xây sản phẩm ở quy mô phù hợp, hiểu các quyết định của mình và có thể
                trình bày trung thực trong hồ sơ.
              </p>
              <SessionPurchase
                name="AI/Data Portfolio"
                price="4.900.000 – 8.900.000 VNĐ"
                duration="8–12 tuần"
                label="Trao đổi về project của bạn"
                preliminary
                requirePayment
                className="mt-7 inline-flex h-12 items-center justify-center rounded-xl border-[1.5px] border-navy-800 bg-white px-5 text-[15px] font-semibold text-navy-800 transition-colors hover:bg-blue-50"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {sampleProjects.map(([number, title]) => (
                <div key={title} className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4">
                  <span className="font-display text-lg text-blue-600/50">{number}</span>
                  <p className="text-sm font-medium text-navy-800">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Overline>Avis học viên</Overline>
            <H2>Học viên nói gì về project của mình</H2>
            <p className="mt-4 text-slate-600">Cảm nhận thật và sản phẩm thật sau chương trình.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {avis.map((a) => (
              <div key={a.name} className="flex flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <AvatarImg src={a.avatar} name={a.name} className="h-12 w-12 text-sm" />
                  <div>
                    <p className="font-semibold text-navy-800">{a.name}</p>
                    <p className="text-xs text-slate-500">{a.track}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-0.5 text-gold-500" aria-label={`${a.rating}/5 sao`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} aria-hidden>{i < a.rating ? "★" : "☆"}</span>
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">&ldquo;{a.quote}&rdquo;</p>
                <ProductImg src={a.product} alt={a.productLabel} className="mt-4 h-40 w-full" />
                <p className="mt-2 text-xs font-medium text-slate-500">{a.productLabel}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Muốn biết project nào phù hợp với ngành bạn apply?</H2>
            <p className="mt-4 text-white/80">
              Học riêng chương trình này, hoặc tiết kiệm hơn trong gói Premium France Pathway.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <SessionPurchase
                name="AI/Data Portfolio"
                price="4.900.000 – 8.900.000 VNĐ"
                duration="8–12 tuần"
                label="Đăng kí"
                preliminary
                requirePayment
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-white px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-white/90"
              />
              <Link href="/tu-van-ho-so" className="text-sm text-blue-100 underline-offset-4 hover:underline">
                Xem gói tư vấn →
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
