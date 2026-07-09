import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Câu hỏi thường gặp về du học Pháp | AFS",
  description:
    "Du học Pháp có cần tiếng Pháp không? Campus France là gì? Chi phí thế nào? Có cam kết visa không? Giải đáp thẳng thắn các câu hỏi thường gặp.",
};

const groups: { title: string; items: [string, string][] }[] = [
  {
    title: "Về du học Pháp",
    items: [
      [
        "Học bằng tiếng Anh ở Pháp có cần tiếng Pháp không?",
        "Không bắt buộc cho hồ sơ, nhưng rất cần cho đời sống: thuê nhà, ngân hàng, khám bệnh, việc làm thêm. Nên có A1/A2 trước khi bay.",
      ],
      [
        "Campus France là gì?",
        "Quy trình bắt buộc với sinh viên Việt Nam apply Pháp, gồm hồ sơ online và một buổi phỏng vấn về kế hoạch học tập của bạn.",
      ],
      [
        "Chi phí du học Pháp khoảng bao nhiêu?",
        "Trường công có học phí thấp đáng kể so với Anh/Mỹ/Úc; tổng chi phí phụ thuộc thành phố và loại trường. Chúng tôi phân tích cụ thể theo hồ sơ trong buổi diagnostic.",
      ],
    ],
  },
  {
    title: "Về chương trình",
    items: [
      [
        "Tôi chưa biết chọn ngành, có tư vấn được không?",
        "Có. Chúng tôi bắt đầu bằng việc phân tích background, sở thích, năng lực, mục tiêu nghề nghiệp và ngân sách để đề xuất hướng đi phù hợp.",
      ],
      [
        "Chương trình có chỉ dành cho ngành CNTT không?",
        "Không. Chúng tôi chuyên sâu về CNTT, Data, AI, Engineering và Business, nhưng vẫn nhận các ngành khác nếu hồ sơ có thể xây dựng chiến lược rõ ràng.",
      ],
      [
        "Có cam kết đậu visa hoặc trường không?",
        "Không. Quyết định thuộc về trường, Campus France và lãnh sự. Chúng tôi không cam kết kết quả, nhưng cam kết giúp hồ sơ được chuẩn bị logic, nhất quán và chuyên nghiệp.",
      ],
      [
        "Tôi có thể chỉ nhờ review motivation letter không?",
        "Có. Nếu bạn đã có sẵn hồ sơ, bạn có thể chọn gói Review hồ sơ.",
      ],
      [
        "Nên bắt đầu chuẩn bị hồ sơ trước bao lâu?",
        "Lý tưởng là 6–12 tháng trước kỳ nhập học. Với hồ sơ cần học bổng hoặc trường cạnh tranh, nên chuẩn bị sớm hơn.",
      ],
      [
        "Khác gì trung tâm du học thông thường?",
        "Chúng tôi là boutique consulting: bắt đầu bằng phân tích background (không bán gói trước), chỉ tập trung nước Pháp, chuyên sâu ngành Tech/Data/AI/Engineering/Business, và không xử lý hồ sơ theo một mẫu duy nhất.",
      ],
      ["Buổi tư vấn có mất phí không?", "Lượt tư vấn đầu tiên miễn phí, 30 phút, không ràng buộc."],
      ["Làm việc online hay trực tiếp?", "Mặc định online qua Google Meet; gặp trực tiếp tại Hà Nội theo lịch hẹn."],
    ],
  },
  {
    title: "Về chương trình học",
    items: [
      [
        "Chưa từng code có học được AI/Data Portfolio không?",
        "Được. Chương trình bắt đầu từ con số 0, cần 5–7 giờ mỗi tuần.",
      ],
      [
        "Project portfolio có bị coi là “làm hộ” không?",
        "Không. Mentor hướng dẫn, bạn tự làm — và phải giải thích được project trong phỏng vấn. Trung thực là nguyên tắc làm việc của chúng tôi.",
      ],
      [
        "Mất bao lâu để từ 0 lên B2 tiếng Pháp?",
        "Thường 9–15 tháng học đều. Nên test trình độ để có lộ trình chính xác.",
      ],
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-6">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>FAQ</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-5xl md:leading-tight">
              Câu hỏi thường gặp
            </h1>
            <p className="mt-4 text-[17px] text-slate-600">Trả lời thẳng — kể cả những câu hỏi khó.</p>
          </div>
        </Section>

        <Section className="pt-4">
          <div className="mx-auto max-w-2xl space-y-12">
            {groups.map((g) => (
              <div key={g.title}>
                <H2>{g.title}</H2>
                <div className="mt-4 divide-y divide-[#EAECF0]">
                  {g.items.map(([q, a]) => (
                    <details key={q} className="group py-4">
                      <summary className="flex cursor-pointer items-center justify-between font-medium text-navy-800 [&::-webkit-details-marker]:hidden">
                        {q}
                        <span className="ml-4 shrink-0 text-blue-600 transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Chưa thấy câu hỏi của bạn?</H2>
            <p className="mt-4 text-white/80">Nhắn Zalo hoặc đặt lịch 30 phút — chúng tôi trả lời thẳng.</p>
            <div className="mt-8">
              <Button href="/dat-lich" variant="onDark">Đặt lịch diagnostic 30 phút</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
