import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card } from "@/components/ui";

export const metadata: Metadata = {
  title: "Chuẩn bị phỏng vấn Campus France — Họ hỏi gì và trả lời thế nào",
  description:
    "Campus France không hỏi khó — họ kiểm tra kế hoạch của bạn có logic không. 5 nhóm câu hỏi, lỗi thường gặp và cách luyện mock interview theo chính hồ sơ của bạn.",
};

const questionGroups = [
  {
    title: "1. Giới thiệu bản thân",
    weak: null,
    better:
      "Ngắn gọn, rõ ràng, liên quan mục tiêu học tập: “Em học kinh tế và quan tâm phân tích dữ liệu trong kinh doanh, nên em tìm chương trình Master kết hợp management và data.”",
  },
  {
    title: "2. Vì sao chọn Pháp?",
    weak: "“Vì Pháp đẹp, văn hóa tốt, giáo dục phát triển.”",
    better:
      "“Pháp có nhiều chương trình kết hợp lý thuyết, thực hành và internship phù hợp định hướng của em; em cũng muốn học thêm tiếng Pháp để hòa nhập tốt hơn.” Không cần nói quá — nói thật và có logic.",
  },
  {
    title: "3. Vì sao chọn ngành này?",
    weak: "“Vì ngành này có nhiều cơ hội.”",
    better:
      "Kết nối ngành học với: quá trình học trước đây, project đã làm, kinh nghiệm thực tập, mục tiêu nghề nghiệp và kỹ năng bạn muốn phát triển.",
  },
  {
    title: "4. Vì sao chọn trường/chương trình này?",
    weak: "“Vì trường nổi tiếng.”",
    better:
      "Nói cụ thể: môn học phù hợp, có internship, có project, thành phố hợp ngân sách, ngôn ngữ học phù hợp với định hướng nghề nghiệp của bạn.",
  },
  {
    title: "5. Kế hoạch sau khi học",
    weak: "“Em muốn có công việc tốt.”",
    better:
      "Không cần cam kết cứng nhắc, cần định hướng hợp lý: lĩnh vực nào, vai trò nào, ngắn hạn tích lũy kinh nghiệm ở đâu, dài hạn muốn đi đến đâu.",
  },
];

const mistakes = [
  "Học thuộc câu trả lời mẫu",
  "Trả lời quá chung chung",
  "Không nhớ tên chương trình/trường",
  "Không biết chương trình học môn gì",
  "Không giải thích được vì sao chọn ngành",
  "Nói quá về tài chính hoặc kế hoạch nghề nghiệp",
  "Motivation letter và câu trả lời phỏng vấn không khớp nhau",
];

export default function CampusFrancePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-8">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Campus France Interview Prep</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-[54px]">
              Campus France không hỏi khó. Họ kiểm tra kế hoạch của bạn có logic không.
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-slate-600">
              Điều quan trọng nhất không phải là học thuộc câu trả lời hoàn hảo — mà là hiểu rõ chính
              hồ sơ của mình. Chúng tôi giúp bạn luyện phỏng vấn theo đúng hồ sơ của bạn, không phải
              theo kịch bản mẫu.
            </p>
            <div className="mt-7">
              <Button href="/dat-lich">Đặt lịch diagnostic 30 phút</Button>
            </div>
          </div>
        </Section>

        <Section bg="blue" className="py-12">
          <p className="mb-5 text-center text-sm font-semibold uppercase tracking-wider text-blue-600">
            Campus France muốn hiểu gì?
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {["Bạn là ai", "Bạn muốn học gì", "Vì sao chọn Pháp", "Vì sao chương trình đó", "Tài chính có hợp lý không", "Kế hoạch có logic không"].map((q) => (
              <span key={q} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-navy-800 shadow-card">
                {q}
              </span>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <H2>5 nhóm câu hỏi thường gặp</H2>
          </div>
          <div className="mx-auto max-w-3xl space-y-5">
            {questionGroups.map((g) => (
              <Card key={g.title}>
                <h3 className="font-semibold text-navy-800">{g.title}</h3>
                {g.weak && (
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    <span className="font-semibold text-[#B54708]">Trả lời yếu:</span> {g.weak}
                  </p>
                )}
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  <span className="font-semibold text-[#12805C]">Tốt hơn:</span> {g.better}
                </p>
              </Card>
            ))}
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-2xl">
            <H2>7 lỗi cần tránh</H2>
            <ul className="mt-6 space-y-3">
              {mistakes.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-[15px] text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B54708]" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-2xl text-center">
            <H2>Chúng tôi luyện thế nào</H2>
            <p className="mt-5 leading-8 text-slate-600">
              Đọc hồ sơ của bạn → xây bộ câu trả lời cá nhân → 2 mock interviews có ghi chú feedback →
              rà tính nhất quán giữa motivation letter, hồ sơ tài chính và câu trả lời. Phỏng vấn
              Campus France không phải bài thi mẹo — nếu bạn chuẩn bị tốt từ đầu, nó sẽ dễ hơn rất nhiều.
            </p>
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Muốn luyện Campus France theo chính hồ sơ của mình?</H2>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/dat-lich" variant="onDark">Đặt lịch diagnostic 30 phút</Button>
              <Link href="/kiem-tra-ho-so" className="text-sm text-blue-100 underline-offset-4 hover:underline">
                hoặc kiểm tra hồ sơ miễn phí →
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
