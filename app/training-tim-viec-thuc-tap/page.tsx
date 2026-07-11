import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Section, Overline, H2, Card } from "@/components/ui";
import { SessionPurchase } from "@/components/session-purchase";

export const metadata: Metadata = {
  title: "Training tìm việc & thực tập tại Pháp — France Prep Academy",
  description:
    "Chuẩn bị CV/LinkedIn chuẩn Pháp, cách tìm và ứng tuyển stage/alternance, luyện phỏng vấn tiếng Pháp và tiếng Anh cho sinh viên Việt Nam tại Pháp.",
};

const forWhom = [
  { title: "Sinh viên năm cuối cần tìm stage", text: "Trường Pháp yêu cầu thực tập bắt buộc — cần hồ sơ và chiến lược tìm nơi nhận sớm." },
  { title: "Sinh viên mới sang, chưa quen thị trường lao động Pháp", text: "Chưa biết CV/LinkedIn kiểu Pháp khác gì, nên tìm việc ở đâu, apply ra sao." },
  { title: "Người sắp tốt nghiệp, muốn ở lại làm việc", text: "Cần chiến lược tìm việc đúng ngành để xin giấy phép lưu trú làm việc (APS) sau tốt nghiệp." },
];

const curriculum = [
  ["CV & LinkedIn chuẩn thị trường Pháp", "Có CV/LinkedIn đúng format nhà tuyển dụng Pháp mong đợi"],
  ["Chiến lược tìm stage/alternance/CDI", "Biết tìm cơ hội qua đâu, cách lọc và ưu tiên nơi ứng tuyển"],
  ["Cold email & thư xin việc", "Viết được email/lettre de motivation thuyết phục, không sáo rỗng"],
  ["Chuẩn bị hồ sơ ứng tuyển song ngữ", "Có bộ hồ sơ tiếng Pháp và tiếng Anh sẵn sàng gửi đi"],
  ["Luyện phỏng vấn tiếng Pháp", "Tự tin trả lời phỏng vấn bằng tiếng Pháp, kể cả câu hỏi hành vi"],
  ["Luyện phỏng vấn tiếng Anh", "Trả lời mạch lạc các câu hỏi phỏng vấn tiếng Anh thường gặp"],
  ["Đưa project/portfolio vào hồ sơ ứng tuyển", "Biết kể project như bằng chứng năng lực khi phỏng vấn"],
  ["Theo dõi & đàm phán offer", "Biết cách theo dõi tiến độ ứng tuyển và phản hồi khi có offer"],
];

const outputs = [
  "CV chuẩn Pháp + CV tiếng Anh",
  "Hồ sơ LinkedIn được tối ưu",
  "Danh sách nơi ứng tuyển phù hợp với ngành",
  "Mẫu cold email/lettre de motivation cá nhân hóa",
  "Luyện phỏng vấn 1:1 với mentor",
  "Kế hoạch ứng tuyển theo timeline thực tế",
];

export default function JobSearchTrainingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section bg="navy" className="relative overflow-hidden">
          <div className="mx-auto max-w-3xl text-center">
            <Overline onDark>Training tìm việc & thực tập</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-white md:text-5xl md:leading-tight">
              Training tìm việc &amp; thực tập tại Pháp
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-8 text-white/80">
              Chuẩn bị hồ sơ, chiến lược ứng tuyển và luyện phỏng vấn để tìm stage, alternance hoặc
              việc làm đầu tiên tại Pháp — không chỉ gửi CV rồi chờ đợi.
            </p>
            <ul className="mx-auto mt-7 grid max-w-2xl gap-2.5 text-left sm:grid-cols-2">
              {["Giá trị trong 9 tháng", "1 Buổi Warmup 1:1", "Tài liệu mẫu", "Sửa CV/Linkedin/Motivation không giới hạn số lần", "3 Buổi Mock Interviews 1:1"].map((c) => (
                <li key={c} className="flex items-center gap-2.5 rounded-xl bg-white/5 px-4 py-2.5 text-[14.5px] font-medium leading-6 text-white">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500 text-[11px] font-bold text-navy-900">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mx-auto mt-7 inline-flex flex-col items-center gap-1.5 rounded-2xl border border-gold-500/40 bg-white/5 px-6 py-4">
              <span className="font-display text-[34px] font-bold leading-none text-gold-500">250 EUR</span>
              <p className="max-w-xs text-sm font-medium text-white/80">Cashback 40 EUR nếu các bạn cam kết lan toả kinh nghiệm đến những người xung quanh</p>
            </div>
            <div className="mt-6 flex justify-center">
              <SessionPurchase
                name="Training tìm việc & thực tập"
                price="250 EUR (cashback 40 EUR nếu cam kết lan toả kinh nghiệm)"
                duration="Giá trị trong 9 tháng"
                label="Đăng kí"
                preliminary
                requirePayment
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-white px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-white/90"
              />
            </div>
            <p className="mx-auto mt-5 max-w-xl text-[10.5px] leading-4 text-white/40">
              Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
            </p>
          </div>
        </Section>

        <Section bg="blue" className="py-14">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Chương trình này có phù hợp với bạn?</Overline>
            <H2>Dành cho ai?</H2>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {forWhom.map((f) => (
              <Card key={f.title}>
                <h3 className="font-semibold text-navy-800">{f.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{f.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <Overline>Nội dung chương trình</Overline>
            <H2>Từ hồ sơ đến buổi phỏng vấn thật</H2>
            <p className="mt-5 leading-7 text-slate-600">
              Không dạy lý thuyết tìm việc chung chung. Mỗi phần được thiết kế để bạn có một sản phẩm
              cụ thể sẵn sàng dùng ngay khi ứng tuyển.
            </p>
          </div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#EAECF0] shadow-card">
            <div className="hidden grid-cols-[90px_1fr_1fr] bg-navy-900 text-sm font-semibold text-white md:grid">
              <div className="p-4">Phần</div><div className="p-4">Nội dung</div><div className="p-4">Kết quả</div>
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
          <div className="mx-auto max-w-2xl">
            <H2>Sau chương trình, bạn có gì?</H2>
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

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Sẵn sàng tìm stage hoặc việc làm đầu tiên tại Pháp?</H2>
            <p className="mt-4 text-white/80">
              Mentor đồng hành cùng bạn từ hồ sơ đến buổi phỏng vấn cuối cùng.
            </p>
            <div className="mt-8 flex justify-center">
              <SessionPurchase
                name="Training tìm việc & thực tập"
                price="250 EUR (cashback 40 EUR nếu cam kết lan toả kinh nghiệm)"
                duration="Giá trị trong 9 tháng"
                label="Đăng kí"
                preliminary
                requirePayment
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-white px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-white/90"
              />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
