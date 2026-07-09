import Link from "next/link";
import { DisclaimerBlock } from "@/components/ui";

export default async function QuizResultPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; field?: string }>;
}) {
  const { name, field } = await searchParams;

  return (
    <div className="min-h-screen bg-blue-50 pb-16">
      <header className="flex h-16 items-center px-4 md:px-8">
        <Link href="/" className="font-display text-base font-semibold text-navy-900">
          AFS
        </Link>
      </header>

      <main className="mx-auto mt-6 w-full max-w-[640px] px-4 md:mt-12">
        <div className="rounded-[16px] border border-[#EAECF0] bg-white p-8 text-center shadow-card md:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F6EF] text-[#12805C]">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1 className="mt-6 font-display text-[28px] leading-9 font-semibold text-navy-800 md:text-4xl md:leading-tight">
            Cảm ơn bạn{name ? `, ${name}` : ""}! Hồ sơ của bạn đang được xem.
          </h1>

          <div className="mt-8 rounded-[12px] bg-blue-50 p-6 text-left">
            <p className="mb-4 font-semibold text-navy-800">Bạn sẽ nhận được trong 24h:</p>
            <ul className="space-y-3 text-[15px] text-slate-600">
              {[
                "Đánh giá sơ bộ hồ sơ",
                "Checklist cá nhân hóa theo ngành & timeline",
                "Đề xuất 2–3 bước tiếp theo",
                "Link đặt lịch diagnostic 30 phút",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-[#12805C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-[12px] border border-blue-100 p-6">
            <p className="font-semibold text-navy-800">Không muốn chờ?</p>
            <p className="mt-1 text-sm text-slate-600">
              Đặt lịch diagnostic 30 phút ngay — miễn phí cho lượt đầu.
            </p>
            <Link
              href="/dat-lich"
              className="mt-4 inline-flex h-12 items-center justify-center rounded-[12px] bg-blue-600 px-8 font-semibold text-white shadow-cta transition-colors hover:bg-blue-500"
            >
              Đặt lịch ngay
            </Link>
          </div>

          {field === "data-ai" && (
            <Link
              href="/nganh/data-ai"
              className="mt-6 block rounded-[12px] bg-paper-50 p-5 text-left transition-shadow hover:shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Dành cho bạn</p>
              <p className="mt-1 font-semibold text-navy-800">Lộ trình Data/AI tại Pháp →</p>
            </Link>
          )}

          <p className="mt-6 text-sm">
            <Link href="/cam-nang" className="font-medium text-blue-600 hover:text-blue-500">
              Tải checklist du học Pháp 2026
            </Link>
          </p>
        </div>

        <DisclaimerBlock />
      </main>
    </div>
  );
}
