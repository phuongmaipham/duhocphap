import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";
import { AddOnSessionCard } from "@/components/services";
import { campusFrancePackages } from "@/lib/services";

export const metadata: Metadata = {
  title: "Gói hỗ trợ Campus France — Basic, Plus, Premium",
  description:
    "Ba mức hỗ trợ hồ sơ Campus France: Basic, Plus và Premium. Chuẩn bị hồ sơ Campus France, visa sinh viên và các bước ổn định tại Pháp.",
};

export default function CampusFrancePackagesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section bg="paper" className="pb-10">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Gói hỗ trợ Campus France</Overline>
            <h1 className="font-display text-[32px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-tight">
              Chọn mức hỗ trợ phù hợp với hồ sơ của bạn
            </h1>
            <p className="mt-5 text-[17px] leading-8 text-slate-600">
              Ba mức hỗ trợ rõ ràng: từ chuẩn bị hồ sơ Campus France, đến visa sinh viên chi tiết,
              nhà ở và các thủ tục ổn định cuộc sống tại Pháp.
            </p>
          </div>
        </Section>

        <Section>
          <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
            {campusFrancePackages.map((pkg) => (
              <AddOnSessionCard key={pkg.slug} addon={pkg} />
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-500">
            Chưa chắc nên chọn gói nào? Đặt buổi đánh giá lộ trình 1:1 để được gợi ý mức hỗ trợ phù hợp.
          </p>
          <div className="mt-8 text-center">
            <Button href="/dich-vu-le#danh-gia-lo-trinh-du-hoc-phap" variant="secondary">Đặt buổi đánh giá lộ trình</Button>
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Cần đồng hành trọn lộ trình hơn?</H2>
            <p className="mt-4 text-white/80">
              Xem hai gói Standard và Elite — đồng hành từ định hướng ngành đến sau khi có kết quả.
            </p>
            <div className="mt-8">
              <Button href="/chuong-trinh" variant="onDark">Xem các gói chương trình</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
