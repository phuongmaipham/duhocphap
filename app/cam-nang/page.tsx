import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Section, Overline, H2 } from "@/components/ui";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Cẩm nang du học Pháp — Campus France, chọn ngành, tiếng Pháp, portfolio",
  description:
    "Hướng dẫn du học Pháp thực tế, từng bước: Campus France hỏi gì, viết motivation letter, học tiếng Anh có cần tiếng Pháp, chuẩn bị portfolio Data/AI.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-8">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Cẩm nang du học Pháp</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-5xl md:leading-tight">
              Guides &amp; Resources
            </h1>
            <p className="mt-4 text-[17px] text-slate-600">
              Hướng dẫn thực tế, từng bước — viết bởi người đã đi qua quy trình, không phải bài PR.
            </p>
          </div>
        </Section>

        <Section bg="paper" className="py-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-[16px] border border-paper-200 bg-white p-8 text-center md:flex-row md:text-left">
            <div className="flex-1">
              <h2 className="font-display text-2xl font-semibold text-navy-800">Checklist du học Pháp 2026</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Toàn bộ các bước từ hôm nay đến ngày bay: giấy tờ, timeline, Campus France, tiếng
                Pháp — trong 1 file PDF. Apply Data/AI, Business hay Engineering? Có thêm phần riêng
                về portfolio.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Kèm 5 email hướng dẫn theo từng giai đoạn. Hủy nhận bất cứ lúc nào.
              </p>
            </div>
            <form className="flex w-full max-w-xs flex-col gap-3" action="mailto:hello@franceprep.vn" method="post">
              <input
                type="email"
                required
                placeholder="Email của bạn"
                className="h-12 rounded-[12px] border border-[#D0D5DD] px-4 text-[15px] outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30"
              />
              <button className="h-12 rounded-[12px] bg-blue-600 font-semibold text-white shadow-cta transition-colors hover:bg-blue-500">
                Tải miễn phí
              </button>
            </form>
          </div>
        </Section>

        <Section bg="paper" className="py-12">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Hướng dẫn theo chủ đề</Overline>
            <H2>Đọc sâu theo đúng giai đoạn của bạn</H2>
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
            <Link
              href="/campus-france"
              className="group flex flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <h3 className="font-semibold text-navy-800 group-hover:text-blue-600">Campus France</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">Hồ sơ và chuẩn bị phỏng vấn Campus France từng bước.</p>
              <span className="mt-4 text-sm font-semibold text-blue-600">Xem hướng dẫn →</span>
            </Link>
            <Link
              href="/phu-huynh"
              className="group flex flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <h3 className="font-semibold text-navy-800 group-hover:text-blue-600">Dành cho phụ huynh</h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">Lộ trình, ngân sách và cách đồng hành cùng con khi du học Pháp.</p>
              <span className="mt-4 text-sm font-semibold text-blue-600">Xem hướng dẫn →</span>
            </Link>
          </div>
        </Section>

        <Section>
          <BlogList />
        </Section>

        <Section bg="blue" className="py-12">
          <div className="mx-auto max-w-2xl text-center">
            <H2>Chưa biết nên đọc gì trước?</H2>
            <p className="mt-3 text-slate-600">
              Làm bài kiểm tra hồ sơ 3 phút — chúng tôi gợi ý đúng bài bạn cần, theo giai đoạn của bạn.
            </p>
            <Link
              href="/kiem-tra-ho-so"
              className="mt-6 inline-flex h-12 items-center rounded-[12px] bg-blue-600 px-8 font-semibold text-white shadow-cta transition-colors hover:bg-blue-500"
            >
              Kiểm tra hồ sơ miễn phí
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
