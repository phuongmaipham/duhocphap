import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section, Overline, H2, Card } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tiếng Pháp cho du học — Survival, Campus France Speaking, TCF/DELF",
  description:
    "Khóa tiếng Pháp cho người sắp sang Pháp: giao tiếp sinh tồn A1–A2, luyện nói Campus France, luyện thi TCF/DELF. Nhóm nhỏ, 1:1, online live. Test trình độ miễn phí.",
};

const HOURS_ARTICLE = "/cam-nang/can-bao-nhieu-gio-hoc-tieng-phap";

const levels = [
  {
    name: "French Starter",
    subtitle: "Bắt đầu lộ trình du học Pháp từ con số 0",
    badge: "Dễ bắt đầu",
    featured: true,
    who: "Người mới bắt đầu hoặc đã từng học rất ít tiếng Pháp, muốn làm quen với ngôn ngữ trước khi theo một lộ trình học dài hơn.",
    goal: "Học viên có thể đọc âm cơ bản, giới thiệu bản thân đơn giản, hiểu một số câu giao tiếp thường gặp và có nền tảng đầu tiên để học tiếp lên A1.",
    schedule: ["8 tuần · 16 buổi live", "90 phút/buổi"],
    content: ["Làm quen với phát âm, bảng chữ cái và cách đọc tiếng Pháp từ đầu", "Biết cách chào hỏi, giới thiệu bản thân và nói những câu đơn giản về mình", "Luyện hỏi – đáp cơ bản trong lớp học và các tình huống quen thuộc", "Học nhóm từ vựng đầu tiên về bản thân, gia đình, số đếm, thời gian và đời sống hằng ngày", "Làm quen với các nền tảng ngữ pháp đầu tiên: être, avoir, aller, articles và cấu trúc câu đơn giản", "Bài tập luyện thêm sau mỗi buổi học để ghi nhớ và duy trì tiến độ"],
    items: ["Giáo viên theo sát từng học viên, sửa lỗi phát âm, mẫu câu và cách diễn đạt trong quá trình học", "Nội dung học được lồng ghép với bối cảnh chuẩn bị du học Pháp: lớp học, đời sống, hồ sơ và định hướng học tập", { text: "Tặng 1 buổi coaching Định Hướng Ngành Tech/Data (trị giá 490.000 VNĐ)", href: "/dat-lich" }],
    price: { original: "4.380.000đ", sale: "3.990.000đ" },
    cta: "Bắt đầu với French Starter",
    note: "Phù hợp nếu bạn muốn bắt đầu nhẹ nhàng nhưng vẫn có lớp nhỏ, giáo viên theo sát và lộ trình rõ ràng.",
  },
  {
    name: "French Foundation",
    subtitle: "Xây nền tảng A1 vững chắc",
    who: "Học viên đã biết một chút tiếng Pháp hoặc vừa hoàn thành French Starter, muốn xây nền tảng A1 bài bản để có thể giao tiếp cơ bản và học tiếp lên các cấp độ cao hơn.",
    goal: "Học viên có thể giao tiếp trong những tình huống đơn giản, hiểu và sử dụng các cấu trúc A1 cơ bản, viết tin nhắn ngắn và chuẩn bị học tiếp lên A1 Practical.",
    schedule: ["8 tuần · 16 buổi live", "90 phút/buổi"],
    content: ["Củng cố phát âm, cách đọc và phản xạ nói cơ bản", "Nắm các cấu trúc nền tảng A1 để tự tạo câu đơn giản", "Sử dụng présent, futur proche và passé composé ở mức cơ bản", "Giao tiếp trong lớp học, đi lại, mua sắm, nhà ở và đời sống hằng ngày", "Viết tin nhắn/email ngắn, đơn giản và lịch sự", "Luyện hội thoại theo tình huống đời sống và du học Pháp"],
    items: ["Lớp nhóm nhỏ, giáo viên theo sát tiến độ và gợi ý cách học tiếp phù hợp với từng học viên", "Bộ mẫu câu giao tiếp A1 cho người mới học tiếng Pháp", { cashback: "300.000đ" }],
    price: { original: "4.380.000đ", sale: "3.990.000đ" },
    cta: "Đăng ký French Foundation",
    note: "Phù hợp nếu bạn muốn học tiếng Pháp nghiêm túc hơn nhưng chưa muốn cam kết một lộ trình dài ngay từ đầu.",
  },
  {
    name: "A1 Practical French",
    subtitle: "Giao tiếp cơ bản cho người chuẩn bị du học",
    who: "Học viên đã có nền tảng cơ bản hoặc vừa hoàn thành French Foundation, muốn học tiếp tiếng Pháp lên A1 để dùng nhiều hơn trong các tình huống thực tế.",
    goal: "Học viên có thể tự tin hơn khi giới thiệu bản thân, hỏi – đáp trong các tình huống quen thuộc, viết email/tin nhắn ngắn và sử dụng tiếng Pháp cơ bản trong môi trường học tập, đời sống.",
    schedule: ["8 tuần · 16 buổi live", "90 phút/buổi · 2 buổi/tuần"],
    content: ["Giới thiệu bản thân, gia đình và việc học", "Hỏi đường, đặt lịch, mua sắm và xử lý tình huống đơn giản", "Viết email/tin nhắn ngắn", "Từ vựng nhà ở, trường học và hành chính cơ bản", "Luyện phản xạ hỏi – đáp đơn giản", "Hội thoại theo bối cảnh du học Pháp"],
    items: ["Lớp nhóm nhỏ, giáo viên theo sát tiến độ và gợi ý cách học tiếp phù hợp với từng học viên", "Bộ mẫu câu A1 cho giao tiếp đời sống và lớp học", "Bộ đề thi thử và văn mẫu A1", { cashback: "300.000đ" }],
    price: "2.190.000đ/tháng",
    cta: "Kiểm tra trình độ",
    note: "Phù hợp nếu bạn đã biết một ít tiếng Pháp và muốn củng cố giao tiếp cơ bản trước khi học tiếp lên A2.",
  },
  {
    name: "A2 Practical French",
    subtitle: "Mở rộng giao tiếp đời sống",
    who: "Học viên đã có nền tảng A1, muốn học tiếp tiếng Pháp lên A2 để giao tiếp tự nhiên hơn trong đời sống, học tập và các tình huống thường gặp khi chuẩn bị du học Pháp.",
    goal: "Học viên có thể giao tiếp trong nhiều tình huống quen thuộc hơn, kể lại trải nghiệm đơn giản, nói về kế hoạch cá nhân và viết email/tin nhắn lịch sự ở mức cơ bản.",
    schedule: ["60 buổi/90 giờ", "90 phút/buổi · 3 buổi/tuần"],
    content: ["Củng cố ngữ pháp và từ vựng nền tảng A2", "Giao tiếp trong các tình huống đời sống: đi lại, mua sắm, nhà ở, trường học", "Hỏi – đáp và xử lý các tình huống đơn giản bằng tiếng Pháp", "Kể lại trải nghiệm, thói quen và kế hoạch cá nhân", "Viết email/tin nhắn lịch sự ở mức cơ bản", "Làm quen với từ vựng hành chính, nhà ở và đời sống du học"],
    items: ["Lớp nhóm nhỏ, giáo viên theo sát tiến độ và gợi ý cách học tiếp phù hợp với từng học viên", "Bộ mẫu câu A2 cho giao tiếp đời sống và lớp học", "Bộ đề thi thử và văn mẫu A2", { cashback: "500.000đ" }],
    price: "2.690.000đ/tháng",
    cta: "Kiểm tra trình độ",
    note: "Phù hợp nếu bạn đã có nền A1 và muốn học tiếp tiếng Pháp theo hướng thực tế, dễ dùng và chuẩn bị lên B1.",
  },
  {
    name: "B1 French for Study & Campus France",
    subtitle: "Diễn đạt rõ hơn về bản thân, ngành học và kế hoạch du học",
    badge: "Phổ biến khi apply",
    who: "Học viên đã có nền tảng A2, muốn học tiếp lên B1 để nói và viết rõ hơn về bản thân, quá trình học tập, lý do chọn ngành, chọn trường và kế hoạch tương lai.",
    goal: "Học viên có thể trình bày rõ ràng hơn về hồ sơ cá nhân, ngành học, lý do chọn Pháp, kế hoạch học tập và định hướng nghề nghiệp bằng tiếng Pháp.",
    schedule: ["80 buổi/120 giờ", "90 phút/buổi · 3 buổi/tuần"],
    content: ["Củng cố ngữ pháp và cấu trúc câu ở trình độ B1", "Luyện diễn đạt ý kiến, lý do và quan điểm cá nhân", "Kể về kinh nghiệm học tập, project, internship hoặc hoạt động liên quan", "Trình bày lý do chọn ngành, chọn trường và chọn Pháp", "Luyện nói theo các chủ đề học tập, đời sống và định hướng nghề nghiệp", "Viết email, đoạn văn và bài trình bày ngắn ở mức B1"],
    items: ["Feedback cá nhân hóa cho bài nói và bài viết", "Bộ đề thi thử và khung văn mẫu B1", { cashback: "700.000đ" }],
    price: "3.490.000đ/tháng",
    cta: "Kiểm tra trình độ",
    note: "Phù hợp nếu bạn muốn nâng tiếng Pháp từ giao tiếp cơ bản lên mức có thể trình bày rõ ràng về hồ sơ, ngành học và kế hoạch du học.",
  },
  {
    name: "B2 Academic & Interview French",
    subtitle: "Tiếng Pháp học thuật, phỏng vấn và ứng tuyển chương trình tiếng Pháp",
    who: "Học viên đã có trình độ B1/B1+, muốn nâng khả năng nói – viết học thuật để học tập, phỏng vấn hoặc ứng tuyển chương trình giảng dạy bằng tiếng Pháp.",
    goal: "Học viên có thể diễn đạt ý kiến có lập luận, viết nội dung học thuật cơ bản, trình bày motivation rõ ràng và chuẩn bị tốt hơn cho phỏng vấn hoặc môi trường học bằng tiếng Pháp.",
    schedule: ["100 buổi/150 giờ", "90 phút/buổi · 3 buổi/tuần"],
    content: ["Lập luận bằng tiếng Pháp", "Viết đoạn học thuật và thư motivation", "Đọc hiểu chương trình học và yêu cầu tuyển sinh", "Trình bày quan điểm cá nhân một cách có cấu trúc"],
    items: ["Luyện phỏng vấn nâng cao", "Correction cá nhân hóa cho bài viết và bài nói", "Bộ văn mẫu học thuật & cấu trúc lập luận tiếng Pháp", "Bộ đề thi thử và khung văn mẫu B2", { cashback: "1.000.000đ" }],
    price: "4.890.000đ/tháng",
    cta: "Kiểm tra trình độ",
    note: "Phù hợp với học viên muốn học bằng tiếng Pháp, phỏng vấn hoặc chuẩn bị hồ sơ học thuật nâng cao.",
  },
];

const frenchFaqs: [string, string, { text: string; href: string }?][] = [
  ["Mất bao lâu để đạt A2, B1 hoặc B2?", "Thời gian phụ thuộc vào trình độ đầu vào, số giờ học mỗi tuần và mức độ tự học. Thông thường, A2 cần khoảng 180–200 giờ học có hướng dẫn từ con số 0, B1 cần khoảng 350–400 giờ và B2 cần khoảng 500–600 giờ.", { text: "Xem bài viết chi tiết về số giờ học cho từng level →", href: HOURS_ARTICLE }],
  ["Có cần biết tiếng Pháp trước không?", "Không nếu bạn bắt đầu ở lộ trình A0–A2. Với B1 và B2, chúng tôi sẽ đánh giá nền tảng trước."],
  ["Có học để thi DELF hoặc TCF không?", "Có thể điều chỉnh lộ trình theo mục tiêu DELF/TCF, bên cạnh năng lực sử dụng tiếng Pháp cho hồ sơ và du học."],
  ["Học chương trình bằng tiếng Anh có cần tiếng Pháp không?", "Vẫn rất nên học. Tiếng Pháp cơ bản giúp bạn tìm nhà, làm thủ tục, khám bệnh, giao tiếp và tìm thực tập tại Pháp."],
  ["Có luyện phỏng vấn Campus France không?", "Có. Nội dung này nằm trong lộ trình B1, B2 và chương trình Campus France Speaking."],
];

const delfResults = [
  { level: "DELF A2", name: "Trần Gia Bảo", image: "/testimonials/delf-a2.jpg" },
  { level: "DELF B1", name: "Ngô Phương Vy", image: "/testimonials/delf-b1.jpg" },
  { level: "DELF B2", name: "Lê Minh Châu", image: "/testimonials/delf-b2.jpg" },
];

const testimonials = [
  { name: "Nguyễn Thu Hà", image: "/testimonials/avatars/1.jpg", rating: 4.8, level: "Học viên A2", text: "Mình từng học tiếng Pháp rất nhiều lần nhưng hay bị mất động lực giữa chừng. Khóa học này khác ở chỗ có Duolingo challenge và cashback nên mình có cảm giác phải duy trì mỗi ngày. Bài học online có thể xem lại nên nếu hôm nào bận mình vẫn không bị tụt lại. Giảng viên dạy dễ hiểu, sửa lỗi kỹ và giải thích thêm nhiều về văn hóa Pháp nên học rất có cảm hứng." },
  { name: "Trần Gia Bảo", image: "/testimonials/avatars/2.jpg", rating: 4.5, level: "Học viên A2", text: "Điều mình thích nhất là khóa học không chỉ dạy ngữ pháp khô khan mà giúp mình có động lực học đều hơn. Duolingo challenge làm mình có thói quen luyện tiếng Pháp mỗi ngày, còn phần cashback khiến mình có thêm mục tiêu để hoàn thành. Bài online xem lại được nên rất tiện cho người đi làm. Giáo viên có chuyên môn tốt, phát âm chuẩn và hiểu văn hóa Pháp nên mình học được nhiều điều thực tế hơn." },
  { name: "Phạm Quốc Anh", image: "/testimonials/avatars/3.jpg", rating: 5.0, level: "Học viên B1", text: "Mình đăng ký vì muốn học tiếng Pháp nghiêm túc nhưng không có nhiều thời gian. Khóa học phù hợp vì bài giảng được tổ chức rõ ràng, có tài liệu online xem lại bất cứ lúc nào. Nhờ có Duolingo challenge, mình duy trì được việc học mỗi ngày thay vì học theo cảm hứng. Giảng viên rất tận tâm, sửa phát âm kỹ và giải thích những tình huống giao tiếp thực tế ở Pháp." },
  { name: "Đặng Khánh Linh", image: "/testimonials/avatars/4.jpg", rating: 4.3, level: "Học viên A2", text: "Trước đây mình học tiếng Pháp hay bỏ cuộc sau vài tuần. Nhưng khóa này có hệ thống theo dõi tiến độ, challenge Duolingo và cashback nên mình thấy có động lực hơn hẳn. Mình cũng thích việc bài học online có thể xem lại, không sợ lỡ buổi hay quên bài. Giảng viên dạy có phương pháp, dễ hiểu và có nhiều hiểu biết về đời sống, văn hóa Pháp nên bài học không bị nhàm chán." },
  { name: "Vũ Hoàng Long", image: "/testimonials/avatars/5.jpg", rating: 4.9, level: "Học viên B1", text: "Khóa học giúp mình học tiếng Pháp đều đặn hơn rất nhiều. Mình đặc biệt thích phần Duolingo challenge vì nó tạo thói quen học mỗi ngày, còn cashback là một động lực rất thực tế để hoàn thành mục tiêu. Nội dung học rõ ràng, bài online có thể xem lại nên tiết kiệm thời gian ôn tập. Giáo viên có trình độ, giải thích dễ hiểu và chia sẻ nhiều kinh nghiệm văn hóa Pháp rất hữu ích." },
  { name: "Hoàng Mai Anh", image: "/testimonials/avatars/6.jpg", rating: 4.6, level: "Học viên B1", text: "Mình thích cách khóa học kết hợp giữa lớp học chính, bài online và thử thách tự học. Nhờ vậy mình không bị phụ thuộc hoàn toàn vào giờ lên lớp mà vẫn có thể xem lại bài khi cần. Duolingo challenge giúp mình giữ nhịp học hằng ngày, còn cashback làm mình có thêm động lực hoàn thành. Giảng viên rất chuyên nghiệp, sửa lỗi chi tiết và giúp mình hiểu tiếng Pháp trong bối cảnh văn hóa thật." },
  { name: "Lê Minh Châu", image: "/testimonials/avatars/7.jpg", rating: 5.0, level: "Học viên B2", text: "Điểm mạnh của khóa học là giúp học viên không bị mất động lực. Mỗi tuần đều có lộ trình rõ ràng, có Duolingo challenge để luyện thêm và có cashback nếu hoàn thành mục tiêu. Bài online xem lại được nên mình tiết kiệm rất nhiều thời gian, không phải tự tìm tài liệu lung tung. Giảng viên dạy chất lượng, phát âm tốt và hiểu văn hóa Pháp nên mình cảm thấy học rất thực tế." },
  { name: "Bùi Đức Duy", image: "/testimonials/avatars/8.jpg", rating: 4.4, level: "Học viên B2", text: "Mình thấy khóa học rất phù hợp với người bận rộn. Bài học online có thể xem lại nên dù không có nhiều thời gian, mình vẫn theo kịp lớp. Duolingo challenge giúp mình duy trì thói quen học mỗi ngày, còn cashback tạo thêm động lực để không bỏ cuộc. Giáo viên có chuyên môn tốt, dạy dễ hiểu và chia sẻ nhiều điều về văn hóa Pháp mà sách vở thường không nói đến." },
  { name: "Ngô Phương Vy", image: "/testimonials/avatars/9.jpg", rating: 4.7, level: "Học viên B1", text: "Sau khóa học, mình không chỉ hiểu bài tốt hơn mà còn có thói quen học tiếng Pháp đều đặn hơn. Duolingo challenge giúp mình luyện mỗi ngày, cashback làm mình có thêm động lực hoàn thành. Mình rất thích phần bài online vì có thể xem lại bất cứ lúc nào, không mất thời gian ghi chép quá nhiều. Giảng viên có trình độ, nhiệt tình và giải thích cả ngôn ngữ lẫn văn hóa Pháp rất dễ hiểu." },
  { name: "Đỗ Nhật Minh", image: "/testimonials/avatars/10.jpg", rating: 4.9, level: "Học viên B2", text: "Khóa học có cách tổ chức rất thông minh: học trên lớp, xem lại bài online, luyện thêm qua Duolingo và có cashback để giữ động lực. Mình cảm thấy việc học tiếng Pháp trở nên nhẹ nhàng hơn nhưng vẫn có kỷ luật. Giáo viên dạy rất có chất lượng, sửa lỗi kỹ, giải thích dễ hiểu và thường liên hệ với văn hóa, đời sống ở Pháp nên bài học rất sinh động." },
];

export default function FrenchPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="pb-8">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>France Prep Academy · French</Overline>
            <h1 className="font-display text-[34px] leading-[42px] font-semibold text-navy-800 md:text-5xl md:leading-tight">
              Tiếng Pháp cho người sắp sang Pháp
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-slate-600">
              Không học để “biết tiếng Pháp”. Học để thuê nhà, mở tài khoản, đi khám bệnh, tìm việc
              làm thêm — và trả lời phỏng vấn Campus France tự tin hơn. Kể cả khi chương trình của bạn
              dạy bằng tiếng Anh.
            </p>
            <div className="mt-7">
              <Button href="/dat-lich">Test trình độ tiếng Pháp — miễn phí</Button>
            </div>
          </div>
        </Section>

        <Section bg="blue" className="py-14">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <H2>Mình có cần tiếng Pháp không?</H2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold text-navy-800">Nếu học bằng tiếng Pháp</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                Bạn cần chứng chỉ TCF/DELF ở mức trường yêu cầu (thường B2, một số chương trình B1).
                Lộ trình 9–15 tháng từ con số 0 — nên bắt đầu sớm.
              </p>
            </Card>
            <Card>
              <h3 className="font-semibold text-navy-800">Nếu học bằng tiếng Anh</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                Không cần bằng — nhưng cần tiếng Pháp sinh tồn (A1/A2) cho đời sống, và A2/B1 nếu muốn
                internship hoặc job étudiant. Vài câu tiếng Pháp trong buổi Campus France cũng cho
                thấy bạn nghiêm túc với kế hoạch hòa nhập.
              </p>
            </Card>
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Chưa chắc mình thuộc nhóm nào?{" "}
            <Link href="/kiem-tra-ho-so" className="font-semibold text-blue-600 hover:text-blue-500">
              Kiểm tra hồ sơ miễn phí →
            </Link>
          </p>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Tiếng Pháp cho du học Pháp</Overline>
            <H2>Lộ trình học tiếng Pháp cho du học Pháp</H2>
            <p className="mt-5 leading-8 text-slate-600">Tiếng Pháp học thuật và thực tế dành cho học sinh, sinh viên chuẩn bị du học: xây nền tảng ngôn ngữ, khả năng giao tiếp và sự tự tin cần thiết cho hồ sơ, phỏng vấn, lớp học và cuộc sống tại Pháp.</p>
          </div>
          <div className="mt-8 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 shadow-card md:p-7">
            <div className="mb-5 flex justify-center">
              <span className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-cta">✨ Mọi khóa học đều bao gồm</span>
            </div>
            <div className="grid gap-4 text-sm font-medium leading-6 text-navy-800 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Học online, có ghi hình chuẩn để xem lại sau mỗi buổi",
                "Duolingo / Self-study access luyện thêm ngoài giờ (trị giá 100.000đ - 200.000đ tuỳ khoá)",
                "Tham gia hội viên cộng đồng chuẩn bị du học Pháp: chia sẻ học tập, đời sống và hồ sơ",
                "Mini Challenge — cơ hội hoàn học phí theo tháng",
              ].map((t) => (
                <p key={t} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">✓</span>
                  {t}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {levels.map((course) => (
              <article key={course.name} className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-card md:p-7 ${course.featured ? "border-blue-600 ring-1 ring-blue-600" : "border-paper-200"}`}>
                {course.badge && <span className="absolute right-5 top-5 rounded-full bg-[#F6EFDF] px-3 py-1 text-[11px] font-bold uppercase text-[#8A6D2F]">{course.badge}</span>}
                <h3 className={`font-display text-xl font-semibold text-navy-800 ${course.badge ? "max-w-[70%]" : ""}`}>{course.name}</h3>
                <p className="mt-1 text-[15px] font-medium text-blue-600">{course.subtitle}</p>
                <div className="mt-5 space-y-4 text-sm leading-6">
                  <div><p className="font-semibold text-navy-800">Dành cho ai</p><p className="mt-1 text-slate-600">{course.who}</p></div>
                  <div className="rounded-xl bg-paper-50 p-4"><p className="mb-1 text-xs font-bold uppercase text-slate-400">Thời lượng</p>{course.schedule.map(line => <p key={line} className="font-medium text-navy-800">{line}</p>)}</div>
                  {"content" in course && course.content && <div><p className="font-semibold text-navy-800">Nội dung học</p><ul className="mt-2 space-y-2">{course.content.map(item => <li key={item} className="flex gap-2.5 text-slate-600"><span className="text-blue-600">✓</span>{item}</li>)}</ul></div>}
                  <div><p className="font-semibold text-navy-800">Quyền lợi trong chương trình</p><ul className="mt-2 space-y-2">{course.items.map(item => typeof item === "string" ? <li key={item} className="flex gap-2.5 text-slate-600"><span className="text-blue-600">✓</span>{item}</li> : "cashback" in item ? <li key={item.cashback} className="group/mc relative flex gap-2.5 text-slate-600"><span className="text-blue-600">✓</span><span>Cashback theo tháng <strong className="text-navy-800">{item.cashback}</strong> nếu hoàn thành <span tabIndex={0} className="cursor-help font-semibold text-blue-600 underline decoration-dotted underline-offset-2 outline-none">mini challenge</span></span><span className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 hidden w-72 rounded-xl border border-paper-200 bg-white p-4 text-left text-xs leading-5 text-slate-600 shadow-card-hover group-hover/mc:block group-focus-within/mc:block"><span className="mb-2 block text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">🎁 Mini challenge — điều kiện</span><span className="block">1. Đi học ít nhất 80% số buổi</span><span className="mt-1 block">2. Hoàn thành Duolingo streak tối thiểu 18/21 ngày</span><span className="mt-1 block">3. Đăng ít nhất 2 bài chia sẻ tiến độ học lên Facebook</span><span className="mt-2 block border-t border-paper-200 pt-2 text-slate-500">Hoàn thành cả 3 để nhận cashback <strong className="text-navy-800">{item.cashback}</strong>/tháng.</span></span></li> :<li key={item.text} className="flex gap-2.5 text-slate-600"><span className="text-blue-600">✓</span><Link href={item.href} className="font-medium text-blue-600 hover:text-blue-500">{item.text}</Link></li>)}</ul></div>
                </div>
                <div className="mt-5 rounded-xl bg-blue-50 p-4"><p className="text-xs font-bold uppercase text-blue-600">Học phí</p>{typeof course.price === "string" ? <p className="mt-1 font-semibold leading-6 text-navy-800">{course.price}</p> : <p className="mt-1 leading-6"><span className="text-slate-400 line-through">{course.price.original}</span> <span className="text-lg font-bold text-navy-800">{course.price.sale}</span></p>}</div>
                <div className="flex-1" />
                <p className="mt-3 text-[10.5px] leading-4 text-slate-400">
                  Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
                </p>
                <Button href="/dat-lich" variant={course.featured ? "primary" : "secondary"} className="mt-4 w-full">{course.cta}</Button>
                {course.note && <p className="mt-2 text-center text-xs leading-5 text-slate-400">{course.note}</p>}
              </article>
            ))}
          </div>
        </Section>


        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Học viên nói gì</Overline>
            <H2>Kết quả thật từ học viên</H2>
            <p className="mt-5 leading-8 text-slate-600">Nhiều học viên đã thi đậu DELF A2, B1, B2 và tự tin hơn khi chuẩn bị du học Pháp.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {delfResults.map((r) => (
              <figure key={r.level} className="overflow-hidden rounded-2xl border border-paper-200 bg-white shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={`${r.name} — ${r.level}`} className="h-56 w-full object-cover" />
                <figcaption className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-semibold text-navy-800">{r.name}</span>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">{r.level}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-slate-400">← Kéo để xem thêm đánh giá →</p>
          <div className="mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card sm:w-[340px]">
                <div className="flex items-center gap-2">
                  <div className="relative inline-block text-sm leading-none tracking-wide">
                    <span className="text-slate-200">★★★★★</span>
                    <span className="absolute inset-0 overflow-hidden text-gold-500" style={{ width: `${(t.rating / 5) * 100}%` }}>★★★★★</span>
                  </div>
                  <span className="text-sm font-bold text-navy-800">{t.rating.toFixed(1)}</span>
                </div>
                <blockquote className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">{t.text}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">{t.name.split(" ").pop()?.[0]}</span>
                  <span><span className="block text-sm font-semibold text-navy-800">{t.name}</span><span className="block text-xs text-slate-500">{t.level}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section bg="paper" className="pb-10">
          <div className="mx-auto max-w-3xl text-center">
            <Overline>Phương pháp học</Overline>
            <H2>Một lộ trình rõ ràng, tương tác và sát mục tiêu du học</H2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Hình thức học linh hoạt", "Học online live không giới hạn địa điểm hoặc học trực tiếp khi có lớp phù hợp. Lộ trình được điều chỉnh theo đầu vào và mục tiêu của học viên."],
              ["Tương tác trong mỗi buổi học", "Lớp nhỏ tạo nhiều thời gian luyện nói, đặt câu hỏi, role-play và nhận correction trực tiếp từ giáo viên thay vì chỉ nghe giảng."],
              ["Phát triển đủ 4 kỹ năng", "Nghe – Nói – Đọc – Viết được kết nối với tình huống đời sống, hồ sơ, Campus France và môi trường học tập tại Pháp."],
            ].map(([title, text], index) => (
              <article key={title} className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card">
                <span className="font-display text-2xl text-blue-600/40">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Nhóm nhỏ", "1:1 theo nhu cầu", "Online live", "Correction cá nhân hóa", "Speaking mỗi tuần"].map((f) => (
              <span key={f} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-navy-800 shadow-card">{f}</span>
            ))}
          </div>
        </Section>

        <Section bg="paper">
          <div className="mx-auto max-w-3xl"><div className="text-center"><Overline>FAQ tiếng Pháp</Overline><H2>Những câu hỏi trước khi bắt đầu</H2></div><div className="mt-8 divide-y divide-paper-200 rounded-2xl border border-paper-200 bg-white px-6">{frenchFaqs.map(([q,a,link]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none justify-between font-semibold text-navy-800">{q}<span className="text-blue-600">+</span></summary><p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>{link && <Link href={link.href} className="mt-2 inline-block text-sm font-semibold text-blue-600 hover:text-blue-500">{link.text}</Link>}</details>)}</div></div>
        </Section>

        <Section className="py-12">
          <div className="mx-auto max-w-3xl">
            <Overline>Đọc thêm trước khi chọn khóa</Overline>
            <Link href={HOURS_ARTICLE} className="group block rounded-2xl border border-paper-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
              <p className="font-display text-xl font-semibold text-navy-800 group-hover:text-blue-600">
                Cần bao nhiêu giờ học tiếng Pháp để đạt A1, A2, B1, B2?
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Hiểu rõ số giờ học thực tế trước khi chọn lộ trình tiếng Pháp cho du học Pháp.
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-blue-600">Đọc bài viết →</span>
            </Link>
          </div>
        </Section>

        <Section bg="navy">
          <div className="mx-auto max-w-2xl text-center">
            <H2 onDark>Bắt đầu bằng bài test 15 phút</H2>
            <p className="mt-4 text-white/80">
              Test miễn phí + feedback từ giáo viên. Biết chính xác mình ở đâu và cần bao lâu để đạt mục tiêu.
            </p>
            <div className="mt-8">
              <Button href="/dat-lich" variant="onDark">Test trình độ tiếng Pháp</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
