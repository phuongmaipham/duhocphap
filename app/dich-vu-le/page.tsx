import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";
import { AddOnSlider } from "@/components/addon-slider";
import { addOns } from "@/lib/services";

export const metadata: Metadata = {
  title: "Dịch vụ tư vấn riêng lẻ — France Prep Academy",
  description:
    "Review CV & Motivation Letter, buổi định hướng ngành với mentor, hoặc hỗ trợ hồ sơ Campus France + giấy tờ — không cần theo trọn lộ trình 24 tháng.",
};

export default function StandaloneServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section bg="paper" className="pb-10">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Dịch vụ tư vấn riêng lẻ</Overline>
            <h1 className="font-display text-[32px] leading-[42px] font-semibold text-navy-800 md:text-[44px] md:leading-tight">
              Cần hỗ trợ một phần nhỏ?
            </h1>
            <p className="mt-5 text-[17px] leading-8 text-slate-600">
              Phù hợp nếu bạn chưa cần theo trọn lộ trình 24 tháng, nhưng muốn được chuyên gia hỗ trợ
              một phần quan trọng trong hồ sơ du học Pháp.
            </p>
          </div>
        </Section>

        <Section>
          <AddOnSlider addOns={addOns} />

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-500">
            Nếu bạn chưa chắc nên chọn dịch vụ nào, hãy đặt lịch tư vấn ngắn để được gợi ý phương án
            phù hợp nhất với tình trạng hồ sơ hiện tại.
          </p>
          <div className="mt-8 text-center">
            <Button href="/dat-lich" variant="secondary">Đặt lịch tư vấn ngắn</Button>
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Riêng cho Campus France</Overline>
            <H2>Cần hỗ trợ sâu hơn về Campus France & visa?</H2>
            <p className="mt-4 leading-8 text-slate-600">
              Xem 3 gói Campus France Basic, Plus và Arrival Support — so sánh rõ những gì được nâng
              cấp ở từng gói.
            </p>
            <div className="mt-7">
              <Button href="/goi-campus-france" variant="secondary">Xem các gói Campus France</Button>
            </div>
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
