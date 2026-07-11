import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";
import { PackageCard } from "@/components/services";
import { mainPackages, addOns } from "@/lib/services";

export const metadata: Metadata = {
  title: "Chương trình đồng hành du học Pháp — France Prep Academy",
  description:
    "Hai gói đồng hành du học Pháp: Apply Pháp Có Định Hướng Ngành và Học Bổng & Hồ Sơ Cạnh Tranh. Mentor trong ngành, sửa hồ sơ không giới hạn, hỗ trợ cả sau khi có admission.",
};

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section bg="paper" className="pb-10">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Chọn chương trình phù hợp</Overline>
            <h1 className="font-display text-[32px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-tight">
              Đồng hành cùng bạn từ hồ sơ đầu tiên đến ngày đặt chân đến Pháp
            </h1>
            <p className="mt-5 text-[17px] leading-8 text-slate-600">
              Mỗi học viên có một xuất phát điểm khác nhau. Chọn gói phù hợp để được định hướng ngành,
              xây hồ sơ thuyết phục, chuẩn bị phỏng vấn và được hỗ trợ cả sau khi có kết quả.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl items-stretch gap-8 md:grid-cols-2">
            {mainPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </Section>

        <Section>
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Dịch vụ tư vấn riêng lẻ</Overline>
            <H2>Cần hỗ trợ một phần nhỏ?</H2>
            <p className="mt-4 leading-8 text-slate-600">
              Phù hợp nếu bạn chưa cần theo trọn lộ trình 24 tháng, nhưng muốn được chuyên gia hỗ trợ
              một phần quan trọng trong hồ sơ du học Pháp.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addon) => (
              <Link
                key={addon.name}
                href={`/dich-vu-le#${addon.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-paper-200 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <p className="font-semibold leading-6 text-navy-800 group-hover:text-blue-600">{addon.name}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-blue-600">{addon.price}</p>
                  <span className="text-sm font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </div>
              </Link>
            ))}
            <Link
              href="/goi-campus-france"
              className="group flex h-full flex-col justify-between rounded-2xl border border-gold-500/40 bg-[#FFFCF5] p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <p className="font-semibold leading-6 text-navy-800 group-hover:text-blue-600">Gói Campus France (Basic / Plus / Arrival Support)</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-[#8A6D2F]">Từ 14.900.000 VNĐ</p>
                <span className="text-sm font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100">→</span>
              </div>
            </Link>
          </div>

          <div className="mt-8 text-center">
            <Button href="/dich-vu-le" variant="secondary">Xem chi tiết dịch vụ lẻ</Button>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Khóa học & đào tạo</Overline>
            <H2>Các chương trình đào tạo kỹ năng</H2>
            <p className="mt-4 leading-8 text-slate-600">
              Bên cạnh hai gói đồng hành hồ sơ, bạn có thể học riêng các chương trình đào tạo dưới đây.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
            {[
              { name: "Tiếng Pháp cho du học", desc: "Lộ trình A0–B2 theo tình huống thật, luyện nói Campus France.", href: "/tieng-phap" },
              { name: "AI/Data Portfolio", desc: "Xây project data/AI thực tế làm bằng chứng cho CV và hồ sơ.", href: "/ai-data-portfolio" },
            ].map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="group flex flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <h3 className="font-semibold text-navy-800 group-hover:text-blue-600">{c.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">{c.desc}</p>
                <span className="mt-4 text-sm font-semibold text-blue-600">Xem chi tiết →</span>
              </Link>
            ))}
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Không chắc gói nào phù hợp?</H2>
            <p className="mt-4 text-white/80">
              Trả lời vài câu hỏi ngắn — chúng tôi đề xuất lộ trình phù hợp với hồ sơ của bạn.
            </p>
            <div className="mt-8">
              <Button href="/kiem-tra-ho-so" variant="onDark">Kiểm tra hồ sơ — miễn phí</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
