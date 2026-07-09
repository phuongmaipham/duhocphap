import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card, DisclaimerBlock } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dành cho phụ huynh — Cho con du học Pháp cần chuẩn bị gì?",
  description:
    "5 điều phụ huynh cần biết trước khi cho con du học Pháp: chọn ngành, tiếng Pháp, hồ sơ có logic, cảnh giác lời cam kết tuyệt đối, chuẩn bị kỹ năng trước khi bay.",
};

const fiveThings = [
  {
    title: "Chọn ngành quan trọng hơn chọn thành phố đẹp",
    text: "Paris, Lyon, Toulouse, Bordeaux đều hấp dẫn. Nhưng điều quan trọng nhất là chương trình học có phù hợp với năng lực, ngoại ngữ, ngân sách gia đình và mục tiêu nghề nghiệp của con không — và trường có hỗ trợ internship, hòa nhập tốt không.",
  },
  {
    title: "Tiếng Pháp là lợi thế lớn — kể cả khi học bằng tiếng Anh",
    text: "Tiếng Pháp giúp con tự tin hơn khi thuê nhà, xử lý giấy tờ, giao tiếp hằng ngày, tìm việc làm thêm và có thêm cơ hội internship. Không nên chờ sát ngày bay mới cho con học — nên chuẩn bị sớm.",
  },
  {
    title: "Hồ sơ cần có logic",
    text: "Một hồ sơ tốt không phải là hồ sơ kể thật nhiều thành tích. Đó là hồ sơ trả lời rõ: con là ai, muốn học gì, vì sao chọn ngành này, vì sao chọn Pháp, chương trình đó phù hợp thế nào, và sau khi học xong con muốn làm gì. Nếu hồ sơ không có logic, motivation letter và phỏng vấn sẽ yếu.",
  },
  {
    title: "Không nên tin lời cam kết tuyệt đối",
    text: "Không ai nên cam kết “100% đậu visa” hoặc “chắc chắn đậu trường”. Quyết định admission thuộc về trường; quyết định visa thuộc về cơ quan lãnh sự. Một đơn vị tư vấn nghiêm túc giúp gia đình chuẩn bị hồ sơ rõ ràng, trung thực, đầy đủ và hợp lý — không hứa quá mức.",
  },
  {
    title: "Nên chuẩn bị kỹ năng trước khi đi",
    text: "Du học không kết thúc ở ngày nhận visa — đó mới là bắt đầu. Trước khi sang Pháp, con nên chuẩn bị: tiếng Pháp cơ bản, kỹ năng tự học, quản lý tiền, viết email, CV/LinkedIn, kiến thức về nhà ở, bảo hiểm, ngân hàng, CAF, và tâm lý sống xa gia đình.",
  },
];

const tenQuestions = [
  "Con muốn học ngành gì, vì sao?",
  "Ngành đó có phù hợp với năng lực của con không?",
  "Chương trình học bằng tiếng Anh hay tiếng Pháp?",
  "Con đã có timeline apply chưa?",
  "Con có biết Campus France là gì không?",
  "Con có motivation letter chưa?",
  "Con có kế hoạch tài chính rõ không?",
  "Con đã chuẩn bị tiếng Pháp cơ bản chưa?",
  "Nếu học Data/Business/Engineering, con có project nào chưa?",
  "Con đã biết các bước về nhà ở, bảo hiểm, ngân hàng chưa?",
];

export default function ParentPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-8">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Dành cho phụ huynh</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-[54px]">
              Cho con du học Pháp — quyết định lớn, cần lộ trình rõ.
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-slate-600">
              Chi phí bao nhiêu? Con nên học ngành gì? Có cần tiếng Pháp không? Học xong có việc làm
              không? Đây là những câu hỏi rất thực tế — và một quyết định du học không nên chỉ dựa
              trên cảm xúc hoặc lời quảng cáo.
            </p>
            <div className="mt-7">
              <Button href="/dat-lich">Đặt lịch diagnostic 30 phút — có buổi riêng cho phụ huynh</Button>
            </div>
          </div>
        </Section>

        <Section className="pt-4">
          <div className="mx-auto max-w-3xl space-y-5">
            {fiveThings.map((item, i) => (
              <Card key={item.title}>
                <div className="flex gap-5">
                  <span className="font-display text-2xl font-semibold text-blue-600">{i + 1}</span>
                  <div>
                    <h2 className="font-semibold text-navy-800">{item.title}</h2>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.text}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        <Section bg="blue">
          <div className="mx-auto max-w-2xl">
            <H2>10 câu phụ huynh nên hỏi con trước</H2>
            <p className="mt-3 text-slate-600">
              Không nên chỉ hỏi “trường đó ranking bao nhiêu?”, “có đậu visa không?”. Hãy hỏi thêm:
            </p>
            <ol className="mt-6 space-y-3">
              {tenQuestions.map((q, i) => (
                <li key={q} className="flex items-start gap-3 rounded-[12px] bg-white p-4 text-[15px] text-navy-800 shadow-card">
                  <span className="font-display font-semibold text-blue-600">{i + 1}.</span>
                  {q}
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-2xl text-center">
            <H2>Chúng tôi đồng hành với phụ huynh thế nào</H2>
            <ul className="mx-auto mt-7 max-w-xl space-y-3 text-left">
              {[
                "Buổi tư vấn riêng cho phụ huynh trong gói France Application Pack",
                "Cập nhật tiến độ theo từng giai đoạn của lộ trình",
                "Báo giá minh bạch trước khi bắt đầu — không phát sinh ẩn",
                "Không giữ giấy tờ gốc của gia đình",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-7 text-slate-600">
                  <svg className="mt-1.5 h-4 w-4 shrink-0 text-[#12805C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <DisclaimerBlock />

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Phụ huynh muốn hiểu lộ trình phù hợp cho con?</H2>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/dat-lich" variant="onDark">Đặt lịch diagnostic 30 phút</Button>
              <Link href="/cam-nang" className="text-sm text-blue-100 underline-offset-4 hover:underline">
                Tải checklist du học Pháp 2026 →
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
