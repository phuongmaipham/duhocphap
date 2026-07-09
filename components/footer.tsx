import Link from "next/link";

const columns = [
  {
    title: "Chương trình",
    links: [
      ["French for Study Abroad", "/tieng-phap"],
      ["Campus France Interview Prep", "/chuong-trinh"],
      ["AI/Data Portfolio", "/ai-data-portfolio"],
      ["Academic & Career Readiness", "/chuong-trinh"],
    ],
  },
  {
    title: "Ngành học",
    links: [
      ["Business / Finance", "/nganh/business-finance"],
      ["Data / AI / Computer Science", "/nganh/data-ai"],
      ["Engineering / Energy", "/nganh/engineering-energy"],
      ["Hospitality / Luxury", "/nganh/hospitality-luxury"],
      ["Design / Communication", "/nganh/design-communication"],
    ],
  },
  {
    title: "Về chúng tôi",
    links: [
      ["Về chúng tôi", "/ve-chung-toi"],
      ["Đội ngũ", "/doi-ngu"],
      ["Dành cho phụ huynh", "/phu-huynh"],
      ["Chuẩn bị Campus France", "/campus-france"],
      ["Câu hỏi thường gặp", "/faq"],
      ["Cẩm nang du học Pháp", "/cam-nang"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        {columns.map((col) => (
          <div key={col.title}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-white/70 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-100">Liên hệ</p>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>hello@franceprep.vn</li>
            <li>WhatsApp: +33 7 69 99 59 23</li>
            <li>Zalo: +84</li>
            <li className="pt-1 font-medium text-white/90">Văn phòng (theo lịch hẹn)</li>
            <li>
              Tại Paris: 10 Rue Pergolèse, 75116 Paris
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 text-xs leading-5 text-white/50 md:px-6">
          <p className="mb-2 text-sm text-white/70">
            Boutique consulting du học Pháp — chuyên sâu ngành Tech, Data, AI, Engineering và Business.
          </p>
          <p>
            © 2026 Avenir France Scholar. Chúng tôi hỗ trợ chuẩn bị hồ sơ rõ ràng, trung thực và có
            logic. Quyết định admission thuộc về trường, quyết định visa thuộc về cơ quan lãnh sự.
          </p>
        </div>
      </div>
    </footer>
  );
}
