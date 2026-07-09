import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card, DisclaimerBlock } from "@/components/ui";

export const metadata: Metadata = {
  title: "Du học Pháp ngành Data/AI/Computer Science — Lộ trình 2026",
  description:
    "Học Data/AI tại Pháp: chọn trường public hay Grande École, học bằng tiếng Anh hay tiếng Pháp, cần portfolio gì. Lộ trình 6 bước + kiểm tra profile miễn phí.",
};

const problems = [
  "Không phân biệt được Université, Grande École, trường tư — và học phí chênh nhau 10 lần.",
  "Master Data ở Pháp cạnh tranh: GPA tốt vẫn trượt nếu thiếu project và motivation letter yếu.",
  "Không biết chọn chương trình tiếng Anh hay tiếng Pháp — mỗi lựa chọn mở một danh sách trường khác nhau.",
  "Campus France hỏi sâu “vì sao ngành này” — trả lời chung chung là điểm trừ lớn.",
];

const pathway = [
  ["Profile evaluation", "Điểm mạnh/yếu so với yêu cầu ngành Data tại Pháp."],
  ["School & program selection", "Public / Grande École / private, EN hay FR, bản đồ ngân sách."],
  ["Technical CV & Portfolio", "Project data/AI thật qua Portfolio Program."],
  ["Motivation letter", "Câu chuyện học thuật nhất quán: điểm số → project → mục tiêu."],
  ["Campus France interview", "Mock theo câu hỏi đặc thù ngành kỹ thuật."],
  ["Visa readiness & final preparation", "Checklist giấy tờ, chỗ ở, trước khi bay."],
];

export default function DataAIPathwayPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-8">
          <div className="grid items-start gap-10 lg:grid-cols-[60fr_40fr]">
            <div>
              <Overline>Lộ trình ngành</Overline>
              <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-[54px]">
                Du học Pháp ngành Data / AI / Computer Science
              </h1>
              <p className="mt-5 text-[17px] leading-7 text-slate-600">
                Pháp là một trong những nơi học Data/AI tốt và chi phí hợp lý nhất châu Âu — nếu bạn
                biết chọn đúng loại trường và chuẩn bị đúng hồ sơ.
              </p>
              <div className="mt-7">
                <Button href="/kiem-tra-ho-so">Kiểm tra profile Data/AI của bạn</Button>
              </div>
            </div>
            <Card className="bg-blue-50">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Pathway snapshot</p>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Bậc học", "Bachelor & Master"],
                  ["Ngôn ngữ", "Tiếng Anh / tiếng Pháp"],
                  ["Học phí tham khảo", "Từ ~3.000€/năm (trường công)"],
                  ["Kỳ nhập học chính", "Tháng 9"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-slate-600">{k}</dt>
                    <dd className="text-right font-medium text-navy-800">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-slate-400">Số liệu tham khảo, thay đổi theo năm.</p>
            </Card>
          </div>
        </Section>

        <Section bg="blue" className="py-12">
          <p className="mb-5 text-center font-semibold text-navy-800">Trang này dành cho bạn nếu:</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              "Học sinh THPT thích toán/tin muốn học CS/AI",
              "Sinh viên apply Master Data/AI",
              "Dân Business/Finance muốn chuyển hướng analytics",
              "Phụ huynh tìm hiểu ngành cho con",
            ].map((p) => (
              <span key={p} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-navy-800 shadow-card">
                ✓ {p}
              </span>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <H2>4 vấn đề thường gặp</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {problems.map((p) => (
              <Card key={p}>
                <p className="text-[15px] leading-7 text-slate-600">{p}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <H2>Lộ trình 6 bước của chúng tôi</H2>
          </div>
          <ol className="mx-auto max-w-2xl space-y-4">
            {pathway.map(([title, text], i) => (
              <li key={title} className="flex gap-5 rounded-[16px] border border-paper-200 bg-white p-5">
                <span className="font-display text-2xl font-semibold text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-semibold text-navy-800">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section>
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold text-navy-800">France Application Pack + Portfolio Program</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Phù hợp cho Master applicants.</p>
              <Link href="/tu-van-ho-so" className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-500">
                Xem chi tiết gói →
              </Link>
            </Card>
            <Card>
              <h3 className="font-semibold text-navy-800">Premium France Pathway</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Trọn gói cho học sinh THPT bắt đầu sớm.</p>
              <Link href="/tu-van-ho-so" className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-500">
                Xem chi tiết gói →
              </Link>
            </Card>
          </div>
        </Section>

        <DisclaimerBlock />

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Hồ sơ của bạn đang ở đâu so với yêu cầu ngành Data/AI tại Pháp?</H2>
            <div className="mt-8">
              <Button href="/kiem-tra-ho-so" variant="onDark">Kiểm tra profile — miễn phí</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
