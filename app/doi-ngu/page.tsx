import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Đội ngũ | AFS",
  description:
    "Gặp gỡ đội ngũ chuyên môn và mentor tại AFS.",
};

const mentoring = [
  ["Định hướng ngành Tech & Data", "Giúp học viên hiểu sự khác nhau giữa Computer Science, Data Science, AI, Software Engineering và Business Analytics."],
  ["Project có giá trị học thuật", "Chọn một bài toán vừa sức, xác định dữ liệu, phạm vi và đầu ra để học viên thực sự hiểu sản phẩm mình xây."],
  ["Portfolio chuyên nghiệp", "Trình bày project trên GitHub hoặc portfolio với logic rõ ràng, thay vì một kho code thiếu ngữ cảnh."],
  ["Câu chuyện ứng tuyển", "Kết nối project với CV, motivation letter và cách trả lời phỏng vấn một cách trung thực, nhất quán."],
];

const coreTeam = [
  {
    name: "TS. Linh Tran",
    image: "/team/linh-tran.png",
    role: "Chuyên gia Tư vấn Giáo dục",
    details: ["Cố vấn định hướng giáo dục và lộ trình học tập"],
  },
  {
    name: "ThS. Anne-Marie Pham",
    image: "/team/phuong-pham.png",
    role: "Chuyên gia Tư vấn ngành Tech/Data/AI",
    details: [
      "Cựu học sinh Phổ thông Năng Khiếu – ĐHQG TP.HCM",
      "Cựu sinh viên Data Science – Université Paris-Saclay",
      "Nhận nhiều học bổng toàn phần quốc tế: Paris-Saclay, Hoàng gia Thái Lan, Lawrence S. Ting",
      "Trader - 10 năm kinh nghiệm trong Data, Trading và phân tích tại các tập đoàn lớn như Société Générale và TotalEnergies",
      "Tác giả bài báo khoa học về Data Science trên hệ thống IEEE",
      "Chứng chỉ chuyên môn về Data, Cloud và Trading từ EPEX, AWS, Google, Microsoft",
      "Định hướng học viên xây dựng hồ sơ theo hướng học thuật, kỹ năng thực tế và câu chuyện nghề nghiệp rõ ràng",
    ],
  },
  {
    name: "ThS. Gigi Thevenot",
    image: "/team/brigitte-thevenot.png",
    role: "Coach linguistique",
    details: [
      "Nhà báo, nhà sản xuất phim",
      "Cựu Giám đốc điều hành công ty phim Saint Louis",
      "Formateur de français langue étrangère",
      "Diplômé FLE, Alliance Française",
      "Préparation DELF/DALF et intégration culturelle",
    ],
  },
];

const mentors = [
  {
    name: "ThS. Anna Nguyen",
    image: "/team/tran-minh-anh.png",
    school: "Chuyên gia Tư vấn ngành Fintech/Finance",
    details: [
      "Tốt nghiệp Viện Khoa học Tài chính Pháp",
      "5+ năm kinh nghiệm tại Pháp trong Data, BI và Finance",
      "Xây dựng hệ thống dữ liệu, dashboard và công cụ phân tích cho doanh nghiệp",
      "Data Engineering, Business Intelligence, Machine Learning và AI trong tài chính",
      "Định hướng Fintech, Finance, Data/AI, portfolio dự án và phỏng vấn tại châu Âu",
    ],
  },
  {
    name: "TS. Rosie Tran",
    image: "/team/rosie-tran.png",
    school: "Chuyên gia Tư vấn Giáo dục",
    details: [
      "Tiến sĩ, giảng viên và nhà nghiên cứu trong lĩnh vực giáo dục quốc tế",
      "Nghiên cứu, giảng dạy và cộng tác tại các trường đại học hàng đầu như Harvard và École Polytechnique",
      "Kinh nghiệm học tập và làm việc tại Pháp, Đức và Mỹ",
      "Từng nhận học bổng và tham gia các chương trình học thuật quốc tế",
      "Định hướng học bổng, chọn trường, hồ sơ học thuật và phỏng vấn du học",
    ],
  },
  {
    name: "Phạm Thùy Dương",
    image: "/team/pham-thuy-duong.png",
    school: "Chuyên viên Hồ sơ",
    details: [
      "Cử nhân Công nghệ thông tin - Đại học Quốc gia TP.HCM",
      "Lập trình, Data Structures, Machine Learning và Web Development",
      "Hỗ trợ hồ sơ kỹ thuật, portfolio dự án, chọn trường IT & Data và phỏng vấn",
      "2 năm kinh nghiệm xây dựng hồ sơ du học Pháp",
      "Hỗ trợ thành công hơn 100 bộ hồ sơ du học",
    ],
  },
];

const teamMembers = [
  coreTeam[0],
  {
    name: mentors[1].name,
    image: mentors[1].image,
    role: mentors[1].school,
    details: mentors[1].details,
  },
  coreTeam[1],
  coreTeam[2],
  ...[mentors[0], mentors[2]].map((mentor) => ({
    name: mentor.name,
    image: mentor.image,
    role: mentor.school,
    details: mentor.details,
  })),
  {
    name: "Cùng các khách mời quốc tế",
    image: "/team/international-guests.png",
    role: "CEO · Giảng viên · Diễn giả",
    details: [
      "Khách mời từ nhiều tổ chức uy tín trên thế giới",
      "Các chuyên gia như O. Peters, C. Schaub, H. Visarius và nhiều diễn giả khác",
      "Chia sẻ góc nhìn thực tế về học thuật, nghề nghiệp và môi trường quốc tế",
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="relative overflow-hidden pb-20 md:pb-28">
          <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-50 blur-3xl" />
          <div className="relative mx-auto max-w-3xl text-center">
            <Overline>Đội ngũ</Overline>
            <h1 className="font-display text-[38px] font-semibold leading-[1.18] text-navy-800 md:text-[58px]">
              Chuyên môn thật.
              <span className="block text-blue-600">Đồng hành có trách nhiệm.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-slate-600">
              AFS kết hợp hiểu biết về hành trình học tập tại Pháp với
              kinh nghiệm thực tế trong công nghệ, dữ liệu và môi trường làm việc quốc tế.
            </p>
          </div>
        </Section>

        <Section bg="blue">
          <div className="mx-auto mb-16 max-w-4xl rounded-3xl border border-blue-100 bg-white p-7 text-center shadow-card md:p-10">
            <p className="text-[16px] leading-8 text-slate-600">
              AFS tập trung vào định hướng các ngành Tech, Data và AI;
              coaching project; cùng cách biến trải nghiệm kỹ thuật thành một portfolio rõ ràng,
              trung thực và có sức nặng trong hồ sơ ứng tuyển.
            </p>
            <blockquote className="mx-auto mt-6 max-w-3xl font-display text-xl italic leading-9 text-navy-800">
              “Một project tốt không cần phức tạp. Nó cần cho thấy bạn hiểu vấn đề, biết mình đã làm gì
              và có thể giải thích điều mình học được.”
            </blockquote>
          </div>
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Đội ngũ chuyên môn</Overline>
            <H2>Mỗi giai đoạn có một người phụ trách đúng chuyên môn.</H2>
            <p className="mt-5 leading-7 text-slate-600">
              Từ định hướng ban đầu đến chiến lược học thuật và hoàn thiện hồ sơ, học viên được
              hỗ trợ bởi người có kinh nghiệm phù hợp với từng phần việc.
            </p>
          </div>
          <div className="mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
            {teamMembers.map((member) => (
              <article key={member.name} className="w-[84vw] shrink-0 snap-start rounded-2xl border border-blue-100 bg-white p-7 text-center shadow-card sm:w-[360px]">
                <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full ring-4 ring-blue-50">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-800 to-blue-600 font-display text-5xl text-white">…</div>
                  )}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-blue-600">{member.role}</p>
                <ul className="mt-5 space-y-2.5 border-t border-[#EAECF0] pt-5 text-left">
                  {member.details.map((detail) => (
                    <li key={detail} className="flex gap-2 text-sm leading-6 text-slate-600">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-3 text-center text-xs font-medium text-slate-400">Kéo sang ngang để xem toàn bộ đội ngũ →</p>
        </Section>

        <Section bg="paper">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <Overline>Vai trò mentoring</Overline>
              <H2>Biến nền tảng kỹ thuật thành một câu chuyện dễ hiểu.</H2>
              <p className="mt-5 leading-7 text-slate-600">
                Mentor không làm project thay học viên. Vai trò của chúng tôi là giúp bạn chọn đúng
                bài toán, tiến bộ theo từng bước và có thể tự bảo vệ những gì xuất hiện trong hồ sơ.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {mentoring.map(([title, text], index) => (
                <article key={title} className="rounded-2xl border border-paper-200 bg-white p-6">
                  <span className="font-display text-xl text-blue-600/40">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-semibold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-3xl text-center">
            <Overline onDark>Không phải một đội ngũ “trên giấy”</Overline>
            <H2 onDark>Chỉ giới thiệu những người trực tiếp tham gia vào hành trình của bạn.</H2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
              Khi chương trình mở rộng với cố vấn hoặc giảng viên mới, trang này sẽ được cập nhật
              minh bạch cùng vai trò và chuyên môn cụ thể của từng người.
            </p>
            <Button href="/tu-van-ho-so" variant="onDark" className="mt-8">Xem chương trình đồng hành</Button>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
