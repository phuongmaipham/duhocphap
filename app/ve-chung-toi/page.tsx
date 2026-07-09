import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Về AFS | Tư vấn du học Pháp cá nhân hóa",
  description:
    "Tìm hiểu AFS — đơn vị tư vấn boutique giúp học sinh, sinh viên Việt Nam xây lộ trình học tập, hồ sơ, tiếng Pháp và portfolio để du học Pháp.",
};

const values = [
  {
    number: "01",
    title: "Cá nhân hóa",
    text: "Mỗi học viên có nền tảng, ngân sách, timeline và mục tiêu khác nhau. Chúng tôi không dùng một danh sách trường hay một mẫu motivation letter cho tất cả.",
  },
  {
    number: "02",
    title: "Trung thực",
    text: "Không tạo thành tích, không viết thay câu chuyện cá nhân và không hứa hẹn kết quả nằm ngoài khả năng kiểm soát. Hồ sơ tốt phải là hồ sơ thật.",
  },
  {
    number: "03",
    title: "Có chiều sâu",
    text: "Chúng tôi đi xa hơn checklist giấy tờ: làm rõ lựa chọn học thuật, xây logic ứng tuyển và giúp học viên có bằng chứng thực tế qua project hoặc portfolio.",
  },
  {
    number: "04",
    title: "Đồng hành",
    text: "Học viên hiểu vì sao mình thực hiện từng bước và chủ động trong chính hồ sơ của mình. Phụ huynh được trao đổi rõ về lộ trình và các mốc quan trọng.",
  },
];

const expertise = [
  ["Chiến lược học thuật", "Chọn ngành, trường và chương trình dựa trên năng lực, mục tiêu và mức độ phù hợp."],
  ["Hồ sơ ứng tuyển", "CV, motivation letter và câu chuyện ứng tuyển được xây dựng nhất quán, có logic."],
  ["Tech · Data · AI", "Coaching project và portfolio cho Computer Science, Data, AI, Software và Business Analytics."],
  ["Tiếng Pháp du học", "Ngôn ngữ thực tế cho Campus France, học tập và đời sống sinh viên tại Pháp."],
  ["Campus France", "Chuẩn bị phỏng vấn theo chính hồ sơ, không học thuộc câu trả lời mẫu."],
  ["Sẵn sàng sang Pháp", "Chuẩn bị tư duy, kỹ năng và những tình huống thực tế trước khi bắt đầu cuộc sống mới."],
];

const process = [
  ["Diagnostic", "Hiểu nền tảng, mục tiêu, ngoại ngữ, ngân sách và khoảng trống hiện tại."],
  ["Roadmap", "Xác định ưu tiên, chương trình phù hợp và kế hoạch chuẩn bị theo thời gian thực tế."],
  ["Preparation", "Cùng học viên xây hồ sơ, phát triển tiếng Pháp hoặc project theo đúng nhu cầu."],
  ["Review", "Rà soát tính nhất quán, luyện trình bày và hoàn thiện trước các mốc quan trọng."],
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="relative overflow-hidden pb-20 md:pb-28">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />
          <div className="relative mx-auto max-w-4xl text-center">
            <Overline>Về AFS</Overline>
            <h1 className="font-display text-[38px] font-semibold leading-[1.18] text-navy-800 md:text-[58px]">
              Một lộ trình du học tốt
              <span className="block text-blue-600">bắt đầu từ việc hiểu chính mình.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-slate-600">
              Chúng tôi giúp học sinh, sinh viên Việt Nam chuẩn bị du học Pháp bằng một lộ trình
              cá nhân hóa—kết nối chiến lược học thuật, hồ sơ ứng tuyển, tiếng Pháp và năng lực thực tế.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/dat-lich">Đặt lịch trao đổi ban đầu</Button>
              <Button href="/tu-van-ho-so" variant="secondary">Khám phá chương trình</Button>
            </div>
          </div>
        </Section>

        <Section bg="blue">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative min-h-[430px] overflow-hidden rounded-3xl bg-navy-900 p-8 text-white md:p-10">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/10" />
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-100">Điều chúng tôi theo đuổi</p>
              <blockquote className="mt-8 font-display text-[30px] leading-[1.4] md:text-[36px]">
                “Không xây một hồ sơ trông hoàn hảo. Xây một hồ sơ có cơ sở, có câu chuyện và đúng với người học.”
              </blockquote>
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between border-t border-white/15 pt-5 md:bottom-10 md:left-10 md:right-10">
                <p className="max-w-xs text-sm leading-6 text-white/65">Boutique advisory dành riêng cho hành trình học tập tại Pháp.</p>
                <span className="font-display text-5xl text-blue-100/30">FR</span>
              </div>
            </div>
            <div>
              <Overline>Câu chuyện của chúng tôi</Overline>
              <H2>Du học không nên bắt đầu bằng một bộ form.</H2>
              <div className="mt-6 space-y-4 text-[15px] leading-8 text-slate-600">
                <p>
                  AFS ra đời từ một quan sát đơn giản: nhiều học sinh muốn
                  học tại Pháp nhưng phải đưa ra những lựa chọn lớn khi chưa có đủ thông tin và định hướng.
                  Chọn ngành nào, trường nào, học bằng tiếng Anh hay tiếng Pháp, và làm sao để hồ sơ
                  thể hiện đúng năng lực—những câu hỏi này không thể được giải quyết bằng một checklist chung.
                </p>
                <p>
                  Vì vậy, chúng tôi tiếp cận mỗi hồ sơ như một bài toán riêng. Trước khi đề xuất chương trình,
                  chúng tôi tìm hiểu nền tảng học tập, trải nghiệm, mục tiêu nghề nghiệp, khả năng ngoại
                  ngữ, ngân sách và thời gian chuẩn bị của từng học viên.
                </p>
                <p className="font-medium text-navy-800">
                  Mục tiêu không chỉ là hoàn thành hồ sơ, mà là giúp học viên hiểu lựa chọn của mình,
                  chuẩn bị thật và có thể tự tin trình bày vì sao mình đã sẵn sàng.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Giá trị cốt lõi</Overline>
            <H2>Bốn nguyên tắc dẫn đường cho mọi hồ sơ</H2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#EAECF0] bg-[#EAECF0] md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="bg-white p-7 md:p-8">
                <span className="font-display text-3xl text-blue-600/30">{value.number}</span>
                <h3 className="mt-8 font-display text-xl font-semibold text-navy-800">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section bg="paper">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <Overline>Năng lực cốt lõi</Overline>
              <H2>Một hệ thống chuẩn bị, không phải những chương trình rời rạc.</H2>
              <p className="mt-5 leading-7 text-slate-600">
                Mỗi phần được kết nối để lựa chọn ngành, hồ sơ, ngoại ngữ và năng lực thực tế cùng
                hỗ trợ một mục tiêu học tập thống nhất.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {expertise.map(([title, text], index) => (
                <article key={title} className="rounded-2xl border border-paper-200 bg-white p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-display font-semibold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-semibold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-3xl text-center">
            <Overline onDark>Sứ mệnh</Overline>
            <H2 onDark>Giúp người học bước vào nước Pháp với sự chuẩn bị, không chỉ với một bộ hồ sơ.</H2>
            <p className="mt-6 text-[16px] leading-8 text-white/70">
              Chúng tôi muốn thu hẹp khoảng cách giữa “được nhận vào học” và “thực sự sẵn sàng để học”.
              Điều đó có nghĩa là học viên hiểu ngành mình chọn, sử dụng được ngôn ngữ, có năng lực
              tự học và có một kế hoạch thực tế cho những năm tiếp theo.
            </p>
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Cách chúng tôi làm việc</Overline>
            <H2>Rõ ràng từ buổi đầu tiên</H2>
          </div>
          <ol className="relative mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-4">
            {process.map(([title, text], index) => (
              <li key={title} className="relative rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-card">
                <p className="font-display text-2xl font-semibold text-blue-600">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-semibold text-navy-800">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-6">
            <p className="font-semibold text-navy-800">Cam kết của chúng tôi</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Chúng tôi không cam kết admission hoặc visa. Những quyết định này thuộc về trường và
              cơ quan có thẩm quyền. Chúng tôi cam kết một quy trình minh bạch, phản hồi có trách nhiệm
              và một hồ sơ trung thực, có logic, được chuẩn bị kỹ lưỡng.
            </p>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-navy-900 to-[#16325E] px-6 py-12 text-center md:px-16 md:py-16">
            <Overline onDark>Bắt đầu một cách rõ ràng</Overline>
            <H2 onDark>Bạn không cần biết mọi câu trả lời trước khi bắt đầu.</H2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
              Hãy bắt đầu bằng việc cho chúng tôi biết bạn đang ở đâu. Buổi trao đổi ban đầu giúp
              xác định điều nên ưu tiên và mức hỗ trợ thực sự phù hợp.
            </p>
            <Button href="/dat-lich" variant="onDark" className="mt-8">Đặt lịch đánh giá hồ sơ</Button>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
