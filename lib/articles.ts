export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type Article = {
  slug: string;
  category: string;
  title: string;
  /** Optional standfirst shown under the H1 — explains why the article is worth reading. */
  subtitle?: string;
  seoTitle: string;
  description: string;
  readMinutes: number;
  updated: string;
  /** Optional hero image path under /public (e.g. "/images/baguette.jpg"). Falls back to a category-tinted banner. */
  image?: string;
  /** Optional byline shown on the hero image as a mentor/author proof card. */
  author?: { name: string; role: string };
  /** Optional "in this article" teaser list. href should point at an h2 block's id. */
  highlights?: { label: string; href: string }[];
  cta: { text: string; label: string; href: string; buttons?: { label: string; href: string }[] };
  blocks: ArticleBlock[];
};

export const categories = [
  "Tất cả",
  "Chọn ngành & trường",
  "Campus France",
  "Tiếng Pháp",
  "AI/Data Portfolio",
  "Visa Readiness",
  "Cuộc sống ở Pháp",
] as const;

export const articles: Article[] = [
  {
    slug: "phong-van-anne-marie-phuong-bouvard-chien-luoc-du-hoc-phap",
    category: "Chọn ngành & trường",
    title: "Du học Pháp không chỉ là tấm bằng — đó là một chiến lược dài hạn",
    subtitle:
      "Phỏng vấn mentor Anne-Marie (Avenir France Scholar) về cách chọn ngành, xây hồ sơ và chuẩn bị sự nghiệp lâu dài tại Pháp — không chỉ để đậu trường.",
    seoTitle: "Phỏng vấn mentor Anne-Marie — Chiến lược du học Pháp (2026)",
    description:
      "Mentor Anne-Marie (Avenir France Scholar) chia sẻ vì sao du học Pháp nên được nhìn như một chiến lược dài hạn: chọn ngành, xây hồ sơ, chuẩn bị nghề nghiệp và cơ hội ở lại Pháp sau tốt nghiệp.",
    readMinutes: 10,
    updated: "2026-07",
    image: "/images/anne-marie-phuong-bouvard.jpg",
    author: { name: "Anne-Marie", role: "Mentor, Avenir France Scholar · Alumni Paris Saclay" },
    highlights: [
      { label: "Vì sao du học Pháp nên là một chiến lược dài hạn, không chỉ một tấm bằng", href: "#chien-luoc-dai-han" },
      { label: "Cơ hội ở lại làm việc và định cư tại Pháp sau tốt nghiệp", href: "#co-hoi-o-lai-phap" },
      { label: "Sai lầm phổ biến nhất khi chuẩn bị hồ sơ du học", href: "#sai-lam-pho-bien" },
      { label: "Vì sao AI, Data, IT, Engineering, Finance là các ngành trọng tâm", href: "#nganh-trong-tam" },
      { label: "4 yếu tố làm nên một hồ sơ du học Pháp thuyết phục", href: "#4-yeu-to-ho-so" },
    ],
    cta: {
      text: "Bạn muốn có một lộ trình apply Pháp không chỉ dừng ở việc đậu trường, mà có định hướng nghề nghiệp và tương lai rõ ràng? Avenir France Scholar đồng hành cùng bạn từ chọn ngành đến sau khi tốt nghiệp.",
      label: "Xem chương trình Standard & Elite",
      href: "/chuong-trinh",
      buttons: [
        { label: "Xem đội ngũ mentor", href: "/doi-ngu" },
        { label: "Đặt lịch tư vấn", href: "/dat-lich" },
      ],
    },
    blocks: [
      {
        type: "p",
        text: "Anne-Marie là mentor đồng hành cùng Avenir France Scholar, từng học Master về Big Data & Data Science tại Paris Saclay và có nhiều năm kinh nghiệm làm việc trong lĩnh vực công nghệ, dữ liệu, ngân hàng và năng lượng tại Paris và Geneva. Trong buổi phỏng vấn dưới đây, chị chia sẻ vì sao du học Pháp nên được nhìn như một chiến lược dài hạn, không chỉ là một tấm bằng.",
      },
      { type: "h2", text: "Chào Anne-Marie, chị có thể giới thiệu ngắn gọn về bản thân không?" },
      {
        type: "p",
        text: "Mình là Anne-Marie. Mình từng học ngành CNTT tại Université Paris-Saclay. Sau khi tốt nghiệp, mình làm việc trong lĩnh vực công nghệ, dữ liệu, ngân hàng và năng lượng tại Paris.",
      },
      {
        type: "p",
        text: "Mình cũng đã trải qua hành trình hội nhập nghề nghiệp và nhập quốc tịch Pháp sau thời gian học tập, làm việc tại Pháp — vì vậy mình hiểu du học Pháp không chỉ là một tấm bằng, mà có thể là nền tảng cho một lộ trình dài hạn tại châu Âu.",
      },
      {
        type: "p",
        text: "Hành trình của mình bắt đầu giống rất nhiều bạn sinh viên Việt Nam: có mong muốn đi du học, muốn phát triển sự nghiệp quốc tế, nhưng chưa biết nên chọn ngành nào, chuẩn bị hồ sơ ra sao, và làm thế nào để biến việc du học thành một bước đi dài hạn cho tương lai.",
      },
      { type: "h2", text: "Điều gì khiến chị muốn đồng hành cùng Avenir France Scholar?", id: "chien-luoc-dai-han" },
      {
        type: "p",
        text: "Mình nghĩ vì mình hiểu cảm giác của một bạn sinh viên Việt Nam khi đứng trước quyết định du học: có rất nhiều thông tin, rất nhiều lựa chọn, nhưng không phải lúc nào cũng biết đâu là hướng phù hợp với mình.",
      },
      {
        type: "p",
        text: "Khi nhìn lại hành trình của mình trong việc học và làm việc với khối ngành kĩ thuật, mình nhận ra rằng du học không chỉ là chuyện “đậu một trường”. Paris Saclay hiện cũng có các track liên quan đến Data Science & AI, kết hợp computer science, mathematics, statistics và statistical learning, nên cách một bạn kể câu chuyện ngành học và định hướng nghề nghiệp rất quan trọng khi chuẩn bị hồ sơ.",
      },
      {
        type: "p",
        text: "Điều mình muốn làm cùng Avenir France Scholar là giúp các bạn nhìn việc du học Pháp như một chiến lược dài hạn: chọn ngành có lý do, chọn trường có logic, viết hồ sơ có câu chuyện, và chuẩn bị Campus France theo chính parcours của mình — chứ không chỉ học thuộc vài câu trả lời mẫu.",
      },
      {
        type: "p",
        text: "Mình không nghĩ mentor nên “làm thay” hồ sơ cho học viên. Vai trò của mentor là giúp các bạn hiểu rõ hơn mình là ai, mình muốn đi đâu, và làm sao để trình bày điều đó một cách thuyết phục với trường, học bổng hoặc Campus France.",
      },
      { type: "h2", text: "Vì sao Pháp là một lựa chọn đáng cân nhắc cho sinh viên Việt Nam?", id: "co-hoi-o-lai-phap" },
      {
        type: "p",
        text: "Pháp không chỉ có chất lượng giáo dục tốt và học phí hợp lý so với nhiều quốc gia khác, mà còn có hệ thống hỗ trợ rõ ràng cho sinh viên quốc tế sau khi tốt nghiệp.",
      },
      {
        type: "p",
        text: "Sau khi hoàn thành chương trình phù hợp, sinh viên có thể có cơ hội xin giấy phép lưu trú để tìm việc hoặc tạo doanh nghiệp tại Pháp. Đây là một bước chuyển tiếp rất quan trọng, vì nó giúp sinh viên có thêm thời gian để tìm công việc phù hợp với ngành học hoặc phát triển dự án kinh doanh của mình.",
      },
      {
        type: "p",
        text: "Về dài hạn, nếu một người học tập, làm việc, cư trú hợp pháp, đóng thuế và hội nhập tốt tại Pháp, họ có thể có cơ hội xây dựng con đường định cư và trong một số trường hợp đủ điều kiện để xin quốc tịch Pháp. Tất nhiên, đây không phải là điều được đảm bảo tự động, mà phụ thuộc vào hồ sơ cá nhân, thời gian cư trú, khả năng tiếng Pháp, mức độ hội nhập, công việc và các điều kiện pháp lý tại thời điểm nộp hồ sơ.",
      },
      { type: "h2", text: "Theo chị, sai lầm lớn nhất của nhiều bạn khi chuẩn bị du học Pháp là gì?", id: "sai-lam-pho-bien" },
      {
        type: "p",
        text: "Sai lầm lớn nhất là chỉ chuẩn bị hồ sơ để “được nhận”, nhưng không chuẩn bị cho giai đoạn sau khi được nhận.",
      },
      {
        type: "quote",
        text: "Một bộ hồ sơ tốt không nên chỉ trả lời câu hỏi: “Tôi muốn học trường nào?” mà còn phải trả lời được: “Tôi muốn xây dựng tương lai như thế nào sau chương trình học này?”",
      },
      {
        type: "p",
        text: "Ví dụ, nếu một bạn muốn học AI, Data, IT, Engineering, Finance hoặc Business tại Pháp, bạn cần hiểu ngành đó có nhu cầu gì, kỹ năng nào quan trọng, thị trường việc làm ra sao, và chương trình học này giúp bạn tiến gần hơn đến mục tiêu nghề nghiệp như thế nào.",
      },
      { type: "h2", text: "Vì sao Avenir France Scholar tập trung mạnh vào AI, IT, Data, Engineering, Finance và Business?", id: "nganh-trong-tam" },
      {
        type: "p",
        text: "Đây là những ngành có tính ứng dụng cao và có nhiều cơ hội nghề nghiệp tại Pháp cũng như châu Âu. Tuy nhiên, đây cũng là những ngành không thể chọn một cách chung chung.",
      },
      {
        type: "p",
        text: "Nếu một bạn nói muốn học AI, câu hỏi tiếp theo phải là: bạn muốn đi theo hướng data science, machine learning, software engineering, business analytics, finance tech, robotics hay ứng dụng AI trong một lĩnh vực cụ thể?",
      },
      {
        type: "p",
        text: "Khi định hướng ngành rõ ràng, hồ sơ sẽ mạnh hơn rất nhiều. Motivation letter không còn là những câu chung chung, mà trở thành một câu chuyện có logic: bạn đã học gì, bạn thiếu gì, chương trình tại Pháp giúp bạn phát triển ra sao, và mục tiêu sau tốt nghiệp của bạn là gì.",
      },
      { type: "h2", text: "Trong quá trình mentoring, chị thường giúp học viên như thế nào?" },
      {
        type: "p",
        text: "Mình bắt đầu bằng việc phân tích nền tảng của học viên: học lực, kinh nghiệm, kỹ năng, hoạt động, điểm mạnh và điểm cần bổ sung. Sau đó, mình giúp các bạn xây dựng lộ trình phù hợp: chọn ngành, chọn trường, chọn chương trình, chuẩn bị CV, motivation letter, hồ sơ Campus France và luyện phỏng vấn.",
      },
      {
        type: "p",
        text: "Với các bạn theo hướng AI, Data, IT hoặc Engineering, mình đặc biệt chú trọng phần project và portfolio. Một project tốt không nhất thiết phải quá phức tạp, nhưng phải thể hiện được tư duy, khả năng học hỏi và sự nghiêm túc với ngành học.",
      },
      {
        type: "p",
        text: "Ngoài ra, mình cũng giúp học viên nhìn xa hơn việc nộp hồ sơ: cần chuẩn bị tiếng Pháp thế nào, nên xây dựng kỹ năng gì trước khi sang Pháp, nên hiểu thị trường việc làm ra sao, và làm thế nào để tăng cơ hội ở lại làm việc hợp pháp sau khi tốt nghiệp.",
      },
      { type: "h2", text: "Chị nghĩ điều gì làm Avenir France Scholar khác biệt so với các dịch vụ tư vấn du học thông thường?" },
      {
        type: "p",
        text: "Điểm khác biệt lớn nhất là chúng mình không xem du học như một bộ hồ sơ giấy tờ, mà xem đó là một chiến lược phát triển dài hạn.",
      },
      {
        type: "p",
        text: "Avenir France Scholar không làm hồ sơ theo kiểu đại trà. Mỗi học viên có một nền tảng, một mục tiêu và một câu chuyện khác nhau. Vì vậy, việc chọn trường, chọn ngành, viết motivation letter và chuẩn bị phỏng vấn cũng phải được cá nhân hóa.",
      },
      {
        type: "p",
        text: "Bên cạnh đó, chương trình được mentor bởi người đã học tập và làm việc tại Pháp và châu Âu. Điều này giúp học viên hiểu rõ hơn không chỉ về hệ thống giáo dục, mà còn về môi trường làm việc, văn hóa nghề nghiệp và những yếu tố quan trọng nếu muốn xây dựng tương lai lâu dài tại Pháp.",
      },
      { type: "h2", text: "Theo chị, một hồ sơ du học Pháp thuyết phục cần có những yếu tố nào?", id: "4-yeu-to-ho-so" },
      { type: "p", text: "Một hồ sơ thuyết phục cần có 4 yếu tố." },
      {
        type: "ul",
        items: [
          "Định hướng ngành rõ ràng — học viên cần hiểu mình muốn học gì và vì sao.",
          "Câu chuyện cá nhân logic — hồ sơ phải cho thấy quá trình phát triển của học viên, chứ không chỉ liệt kê thành tích.",
          "Sự phù hợp giữa học viên và chương trình học — không phải trường nào tốt cũng phù hợp với mọi người.",
          "Kế hoạch sau tốt nghiệp — đặc biệt quan trọng với những bạn xem du học Pháp như một bước đệm để phát triển sự nghiệp, tìm việc, định cư hợp pháp hoặc xa hơn là xin quốc tịch trong tương lai.",
        ],
      },
      { type: "h2", text: "Chị muốn gửi lời nhắn gì đến các bạn đang chuẩn bị hồ sơ du học Pháp?" },
      {
        type: "quote",
        text: "Đừng chỉ hỏi: “Làm sao để đậu trường?” Hãy hỏi thêm: “Sau khi đậu, mình sẽ đi tiếp như thế nào?”",
      },
      {
        type: "p",
        text: "Du học Pháp có thể mở ra nhiều cơ hội, nhưng cơ hội đó chỉ thật sự có giá trị khi bạn có kế hoạch rõ ràng. Bạn cần biết mình chọn ngành vì lý do gì, chương trình đó giúp bạn phát triển ra sao, và sau khi tốt nghiệp bạn muốn xây dựng sự nghiệp ở đâu.",
      },
      {
        type: "p",
        text: "Định cư hay xin quốc tịch là một hành trình dài, không thể hứa trước và cũng không nên xem như điều tự động. Nhưng nếu được chuẩn bị đúng từ đầu — từ ngành học, hồ sơ, tiếng Pháp, kỹ năng nghề nghiệp đến chiến lược sau tốt nghiệp — bạn sẽ có nền tảng tốt hơn để mở rộng cơ hội tại Pháp và châu Âu.",
      },
      {
        type: "p",
        text: "Tại Avenir France Scholar, mình mong muốn đồng hành cùng học viên trong hành trình đó: không chỉ để các bạn có một bộ hồ sơ tốt hơn, mà còn để các bạn tự tin hơn với lựa chọn học tập, nghề nghiệp và tương lai của chính mình.",
      },
    ],
  },
  {
    slug: "du-hoc-phap-co-dat-khong",
    category: "Chọn ngành & trường",
    title: "Du học Pháp có thật sự đắt như bạn nghĩ?",
    seoTitle: "Du học Pháp có đắt không? Chi phí, học phí và cách tiết kiệm (2026)",
    description:
      "Du học Pháp có thật sự đắt? Phân tích học phí trường công, trường tư, chi phí sinh hoạt, CAF, nhà ở, visa và cách chuẩn bị hồ sơ để tối ưu chi phí.",
    readMinutes: 8,
    updated: "2026-07",
    cta: {
      text: "Bạn muốn biết hồ sơ của mình nên chọn trường công, chương trình tiếng Anh hay hướng học bổng nào để tối ưu chi phí? Avenir France Scholar giúp bạn xây lộ trình apply Pháp có chiến lược.",
      label: "Xem gói Apply Pháp",
      href: "/services/apply-phap",
      buttons: [
        { label: "Kiểm tra hồ sơ", href: "/kiem-tra-ho-so" },
        { label: "Đặt lịch tư vấn", href: "/dat-lich" },
      ],
    },
    blocks: [
      {
        type: "p",
        text: "Nhiều bạn muốn đi du học Pháp nhưng dừng lại ngay từ bước đầu vì nghĩ rằng du học chắc phải tốn 700 triệu đến 1 tỷ mỗi năm, gia đình không đủ điều kiện, chưa biết tiếng Pháp hoặc hồ sơ chưa đủ cạnh tranh.",
      },
      {
        type: "p",
        text: "Thực tế, du học Pháp có thể hợp lý hơn rất nhiều nếu bạn chọn đúng trường, đúng chương trình và chuẩn bị hồ sơ đúng cách. Chi phí không chỉ phụ thuộc vào quốc gia, mà phụ thuộc rất lớn vào chiến lược chọn trường, thành phố, ngôn ngữ học, học bổng và cách chuẩn bị trước khi sang Pháp.",
      },
      { type: "quote", text: "Du học Pháp không đơn giản là đắt hay rẻ. Điều quan trọng là bạn có làm đúng từ đầu hay không." },
      { type: "h2", text: "Chọn đúng trường có thể tiết kiệm hàng trăm triệu mỗi năm" },
      {
        type: "p",
        text: "Ở Pháp, sự khác biệt giữa trường công và trường tư có thể rất lớn. Với nhiều chương trình trường công, học phí có thể chỉ khoảng 200–4.000€/năm, tùy bậc học, quốc tịch, chính sách miễn giảm và chương trình cụ thể.",
      },
      {
        type: "p",
        text: "Trong khi đó, nhiều trường tư, business school hoặc chương trình quốc tế có thể có học phí khoảng 10.000–18.000€+/năm. Nghĩa là chỉ riêng việc chọn đúng trường công hoặc chương trình có học phí hợp lý đã có thể giúp tiết kiệm khoảng 6.000–14.000€/năm, tương đương khoảng 160–380 triệu đồng mỗi năm.",
      },
      {
        type: "p",
        text: "Với chương trình 2 năm, khoản chênh lệch này có thể lên đến 300–700 triệu đồng. Đây là lý do chọn trường không nên chỉ dựa vào việc “trường nào dễ đậu”, mà cần nhìn cả học phí, chất lượng chương trình, cơ hội thực tập, vị trí địa lý và triển vọng nghề nghiệp.",
      },
      { type: "h2", text: "Nếu làm đúng, tổng chi phí có thể hợp lý hơn nhiều" },
      {
        type: "p",
        text: "Campus France thường ước tính sinh viên tại Pháp cần khoảng 600–800€/tháng cho sinh hoạt, bao gồm ăn ở, đi lại và chi phí hằng ngày, tùy thành phố và loại nhà ở.",
      },
      {
        type: "p",
        text: "Nếu học trường công, chọn thành phố hợp lý, tìm được nhà phù hợp và làm đúng các bước hỗ trợ như CAF, tổng chi phí một năm có thể rơi vào khoảng 8.000–12.000€/năm trong nhiều trường hợp, tức khoảng 220–330 triệu đồng/năm cho cả học phí và sinh hoạt.",
      },
      {
        type: "table",
        headers: ["Hạng mục", "Mức có thể tối ưu"],
        rows: [
          ["CAF / hỗ trợ nhà ở nếu chuẩn bị đúng và nộp sớm", "100–250€/tháng · 1.200–3.000€/năm"],
          ["Chọn ngân hàng phù hợp, tránh carte bancaire phí cao", "5–15€/tháng · 60–180€/năm"],
          ["Tránh scam nhà ở, đặt cọc sai hoặc chọn nhà không phù hợp", "300–1.000€"],
          ["Chọn bảo hiểm, SIM và dịch vụ sinh viên hợp lý", "100–300€/năm"],
          ["Tránh lỗi visa, giấy tờ hoặc đặt vé sai thời điểm", "100–500€+"],
          ["Tổng tiềm năng", "Khoảng 1.000–3.500€ · tương đương 27–95 triệu VND"],
        ],
      },
      { type: "h2", text: "Trường tốt không chỉ giúp tiết kiệm tiền" },
      {
        type: "p",
        text: "Một sai lầm phổ biến là chỉ nhìn vào việc “đậu được trường nào đó” mà không nhìn xa hơn: trường đó có phù hợp ngành không, cơ hội thực tập thế nào, mạng lưới alumni ra sao, vị trí địa lý có thuận lợi cho việc tìm việc không, và chương trình học có giúp mình đi đúng hướng nghề nghiệp không.",
      },
      {
        type: "p",
        text: "Một hồ sơ tốt không chỉ giúp bạn tăng cơ hội vào trường có học phí hợp lý hơn, mà còn giúp bạn nhắm đến các chương trình có chất lượng đào tạo, cơ hội thực tập và triển vọng việc làm tốt hơn sau tốt nghiệp.",
      },
      { type: "h2", text: "Vấn đề là nhiều bạn không biết bắt đầu từ đâu" },
      {
        type: "p",
        text: "Rất nhiều học sinh – sinh viên có năng lực, nhưng hồ sơ lại chưa thể hiện được giá trị thật của mình. CV có thông tin nhưng chưa biết nhấn mạnh điểm nào. Motivation letter còn chung chung. Study plan chưa có logic rõ. Câu chuyện cá nhân chưa đủ thuyết phục.",
      },
      {
        type: "p",
        text: "Kết quả là hồ sơ nhìn “có vẻ đầy đủ”, nhưng thiếu điểm nhấn để cạnh tranh. Điều quan trọng không phải là hồ sơ ban đầu đẹp đến đâu, mà là bạn có biết xây dựng lại câu chuyện hồ sơ, chọn đúng hướng đi và tạo thêm bằng chứng thực tế cho năng lực của mình hay không.",
      },
      { type: "h2", text: "Không biết tiếng Pháp không có nghĩa là không thể bắt đầu" },
      {
        type: "p",
        text: "Tại Pháp có nhiều chương trình giảng dạy bằng tiếng Anh, đặc biệt ở bậc Master, business, engineering, AI, Data, IT và các ngành quốc tế. Tuy nhiên, biết tiếng Pháp vẫn là lợi thế lớn cho cuộc sống, thực tập, xin việc và hòa nhập.",
      },
      {
        type: "p",
        text: "Điều quan trọng là phải biết mình nên chọn chương trình tiếng Anh hay tiếng Pháp, cần chuẩn bị ngôn ngữ ở mức nào, và timeline học tiếng ra sao để không bị trễ kỳ apply.",
      },
      { type: "h2", text: "AFS giúp bạn tối ưu chi phí bằng chiến lược hồ sơ" },
      {
        type: "ul",
        items: [
          "Định hướng ngành và chọn trường theo mục tiêu học tập, tài chính và nghề nghiệp",
          "Xây dựng câu chuyện hồ sơ để CV, motivation letter và study plan có logic hơn",
          "Training AI/Data Portfolio độc quyền cho học viên theo AI, Data, IT, Engineering, Business Analytics hoặc Finance Tech",
          "Sửa hồ sơ nhiều vòng trong thời hạn chương trình",
          "Luyện phỏng vấn và mock interview theo hồ sơ thật",
          "Đồng hành sau admission: visa, nhà ở, CAF, ngân hàng, bảo hiểm và checklist sang Pháp",
        ],
      },
      {
        type: "p",
        text: "Nếu chọn sai trường, sai chương trình, nộp hồ sơ chung chung và không biết tối ưu chi phí, du học Pháp có thể rất đắt. Nhưng nếu chọn đúng hướng, xây dựng hồ sơ tốt và chuẩn bị bài bản, Pháp có thể là một trong những lựa chọn du học có chi phí hợp lý, chất lượng đào tạo tốt và cơ hội nghề nghiệp dài hạn cho học sinh – sinh viên Việt Nam.",
      },
    ],
  },
  {
    slug: "data-ai-nganh-hoc-chien-luoc-phap-chau-au",
    category: "AI/Data Portfolio",
    title: "Vì sao Data & AI đang trở thành ngành học chiến lược tại Pháp và châu Âu?",
    seoTitle: "Vì sao nên học Data & AI tại Pháp và châu Âu? (2026)",
    description:
      "Data và AI đang trở thành trụ cột phát triển tại Pháp và châu Âu. Khám phá cơ hội học tập, nghề nghiệp và cách chuẩn bị hồ sơ Data/AI thuyết phục.",
    readMinutes: 9,
    updated: "2026-07",
    cta: {
      text: "Bạn muốn xây dựng lộ trình du học Pháp ngành Data, AI hoặc Business Analytics? Avenir France Scholar giúp bạn chọn hướng học, chuẩn bị project và xây dựng câu chuyện hồ sơ có chiến lược.",
      label: "Xem chương trình AI/Data Portfolio",
      href: "/ai-data-portfolio",
      buttons: [
        { label: "Kiểm tra hồ sơ", href: "/kiem-tra-ho-so" },
        { label: "Đặt lịch tư vấn", href: "/dat-lich" },
      ],
    },
    blocks: [
      {
        type: "p",
        text: "Trong vài năm gần đây, Data và AI không còn chỉ là “ngành hot”. Đây đang trở thành một trong những trụ cột phát triển của Pháp và châu Âu, từ giáo dục, nghiên cứu, công nghiệp, tài chính, y tế đến năng lượng và khởi nghiệp công nghệ.",
      },
      {
        type: "p",
        text: "Với học sinh – sinh viên Việt Nam muốn du học Pháp, đây là thời điểm rất tốt để định hướng sớm vào các ngành như Data Science, Artificial Intelligence, Computer Science, Machine Learning, Business Analytics, FinTech, Engineering và Digital Business.",
      },
      { type: "h2", text: "Pháp đang đầu tư mạnh vào AI và nhân lực công nghệ" },
      {
        type: "p",
        text: "Pháp không chỉ nổi tiếng về văn hóa, thời trang hay kinh doanh. Trong những năm gần đây, Pháp đang xây dựng vị thế là một trong những trung tâm công nghệ và AI quan trọng của châu Âu.",
      },
      {
        type: "p",
        text: "Chiến lược AI của Pháp nằm trong kế hoạch đầu tư France 2030, với mục tiêu phát triển nghiên cứu, đào tạo và ứng dụng AI trong nhiều lĩnh vực trọng điểm. Pháp cũng đặt mục tiêu tăng mạnh số lượng chuyên gia AI và xây dựng các trung tâm đào tạo – nghiên cứu có tầm quốc tế.",
      },
      {
        type: "p",
        text: "Điều này có nghĩa là sinh viên theo học Data và AI tại Pháp không chỉ học lý thuyết, mà còn có cơ hội tiếp cận hệ sinh thái gồm trường đại học, viện nghiên cứu, startup, tập đoàn công nghệ và các chương trình đổi mới sáng tạo.",
      },
      { type: "h2", text: "Châu Âu cần nhân lực AI có trách nhiệm và hiểu dữ liệu" },
      {
        type: "p",
        text: "Điểm khác biệt của châu Âu là không chỉ chạy theo AI nhanh, mà còn tập trung vào AI an toàn, minh bạch và có trách nhiệm. Đạo luật AI của Liên minh châu Âu có hiệu lực từ ngày 1/8/2024, tạo khung pháp lý cho việc phát triển và sử dụng AI có trách nhiệm.",
      },
      {
        type: "p",
        text: "Điều này tạo ra nhu cầu mới trên thị trường lao động: không chỉ cần người biết xây dựng mô hình, mà còn cần người hiểu data governance, AI ethics, risk management, compliance, privacy, model validation và business impact.",
      },
      {
        type: "ul",
        items: [
          "Data Scientist",
          "Machine Learning Engineer",
          "AI Engineer",
          "Data Engineer",
          "Business/Data Analyst",
          "AI Product Manager",
          "Risk & Model Validation Analyst",
          "FinTech, HealthTech hoặc EnergyTech Data Specialist",
          "AI Governance & Compliance Specialist",
        ],
      },
      {
        type: "p",
        text: "Đây là lợi thế lớn cho những bạn không muốn chỉ làm lập trình viên thuần túy, mà muốn kết hợp công nghệ với kinh doanh, tài chính, kỹ thuật hoặc quản lý.",
      },
      { type: "h2", text: "AI không chỉ dành cho dân IT" },
      {
        type: "p",
        text: "Một hiểu lầm phổ biến là muốn học AI thì phải cực giỏi lập trình từ đầu. Thực tế, hệ sinh thái Data & AI ở Pháp và châu Âu rất rộng. Có những chương trình thiên về kỹ thuật, nhưng cũng có nhiều chương trình kết hợp với Business, Finance, Management, Engineering, Marketing Analytics hoặc Public Policy.",
      },
      {
        type: "ul",
        items: [
          "Nếu mạnh Toán – Tin: Computer Science, Data Science, Machine Learning hoặc AI Engineering.",
          "Nếu mạnh Kinh tế – Tài chính: Business Analytics, FinTech, Quantitative Finance hoặc Risk Analytics.",
          "Nếu mạnh Kỹ thuật: Industrial AI, Robotics, Energy Data hoặc Smart Systems.",
          "Nếu muốn hướng quản lý: Digital Transformation, AI Product hoặc Data Strategy.",
        ],
      },
      {
        type: "quote",
        text: "Điều quan trọng không phải là chọn ngành nghe “hot” nhất, mà là chọn đúng lộ trình phù hợp với năng lực, hồ sơ học tập và mục tiêu nghề nghiệp.",
      },
      { type: "h2", text: "Pháp có lợi thế lớn cho sinh viên Việt Nam" },
      {
        type: "p",
        text: "So với nhiều nước nói tiếng Anh, Pháp có lợi thế về học phí công lập tương đối hợp lý, nhiều chương trình chất lượng cao, hệ sinh thái nghiên cứu mạnh và cơ hội học bổng đa dạng.",
      },
      {
        type: "p",
        text: "Ngoài các trường đại học công lập, Pháp còn có hệ thống Grande École, trường kỹ thuật, trường kinh doanh và các chương trình master quốc tế bằng tiếng Anh. Với những bạn có hồ sơ tốt, định hướng rõ và biết chuẩn bị sớm, cơ hội vào các chương trình Data, AI, Engineering hoặc Business tại Pháp là hoàn toàn thực tế.",
      },
      {
        type: "p",
        text: "Pháp và châu Âu cũng đang thúc đẩy nhiều sáng kiến hỗ trợ startup, doanh nghiệp nhỏ và đổi mới AI. Sinh viên vì thế có thể xây dựng lộ trình dài hơn việc “đi học”: thực tập, làm việc, nghiên cứu, khởi nghiệp hoặc phát triển sự nghiệp tại châu Âu.",
      },
      { type: "h2", text: "Vì sao hồ sơ Data & AI cần được chuẩn bị khác?" },
      {
        type: "p",
        text: "Các ngành Data và AI có tính cạnh tranh cao. Một bộ hồ sơ tốt không chỉ cần bảng điểm và chứng chỉ tiếng Anh hoặc tiếng Pháp. Trường thường muốn thấy ứng viên có tư duy logic, hiểu ngành, có dự án hoặc định hướng rõ ràng.",
      },
      {
        type: "ul",
        items: [
          "Vì sao bạn chọn Data/AI?",
          "Bạn đã học gì liên quan đến toán, lập trình, thống kê, kinh tế hoặc kỹ thuật?",
          "Bạn có dự án cá nhân, bài nghiên cứu, internship, portfolio hay chứng chỉ online nào không?",
          "Bạn muốn ứng dụng AI/Data trong finance, healthcare, energy, business, engineering hay education?",
          "Vì sao chương trình tại Pháp phù hợp với mục tiêu của bạn?",
          "Sau khi học xong, bạn muốn phát triển sự nghiệp như thế nào?",
        ],
      },
      {
        type: "p",
        text: "Đây là phần nhiều ứng viên Việt Nam thường làm chưa đủ tốt. Motivation letter dễ bị chung chung, chỉ viết “em thích công nghệ” hoặc “AI là tương lai”, nhưng chưa chứng minh được vì sao hồ sơ của mình phù hợp với ngành.",
      },
      { type: "h2", text: "Avenir France Scholar hỗ trợ gì?" },
      {
        type: "p",
        text: "Avenir France Scholar đồng hành cùng học sinh – sinh viên Việt Nam xây dựng lộ trình du học Pháp trong các ngành AI, IT, Data, Engineering, Finance và Business.",
      },
      {
        type: "p",
        text: "Chúng tôi hỗ trợ từ bước chọn ngành, chọn trường, phân tích điểm mạnh hồ sơ, xây dựng câu chuyện cá nhân, chuẩn bị portfolio/dự án, motivation letter, Campus France đến visa.",
      },
      {
        type: "p",
        text: "Điểm khác biệt là chúng tôi không chỉ giúp bạn “nộp hồ sơ”, mà giúp bạn xây dựng một định hướng học tập và nghề nghiệp có chiến lược. Với các ngành Data & AI, hồ sơ thuyết phục cần cho thấy bạn hiểu ngành, hiểu thị trường, hiểu vì sao Pháp và châu Âu là lựa chọn phù hợp, đồng thời có kế hoạch phát triển rõ ràng sau khi tốt nghiệp.",
      },
      { type: "h2", text: "Kết luận" },
      {
        type: "p",
        text: "Data và AI sẽ tiếp tục là những ngành quan trọng trong quá trình chuyển đổi số của Pháp và châu Âu. Nhưng cơ hội không dành cho những hồ sơ chuẩn bị vội vàng hoặc chọn ngành chỉ vì “nghe hot”.",
      },
      {
        type: "p",
        text: "Cơ hội thuộc về những bạn biết chuẩn bị sớm, chọn đúng chương trình, xây dựng hồ sơ có logic và thể hiện được tiềm năng phát triển dài hạn. Du học Pháp ngành Data & AI không chỉ là đi học một ngành công nghệ — đó là bước đầu để xây dựng một sự nghiệp quốc tế trong kỷ nguyên số.",
      },
    ],
  },
  {
    slug: "can-bao-nhieu-gio-hoc-tieng-phap",
    category: "Tiếng Pháp",
    title: "Cần bao nhiêu giờ học tiếng Pháp để đạt A1, A2, B1, B2?",
    seoTitle: "Cần bao nhiêu giờ học tiếng Pháp để đạt A1, A2, B1, B2? (2026)",
    description:
      "Số giờ học thực tế để đạt A1, A2, B1, B2 theo CEFR, timeline tham khảo từ A0, và mức tiếng Pháp bạn cần cho đời sống, Campus France và học tập tại Pháp.",
    readMinutes: 8,
    updated: "2026-07",
    cta: {
      text: "Nếu bạn chưa biết mình đang ở trình độ nào, hãy bắt đầu bằng bài kiểm tra trình độ tiếng Pháp. Nếu bạn mới bắt đầu, khóa A0–A2 giúp bạn xây nền tảng giao tiếp và đời sống. Nếu bạn đã có A2/B1, chúng tôi sẽ đề xuất lộ trình B1/B2 phù hợp với hồ sơ du học Pháp.",
      label: "Kiểm tra trình độ tiếng Pháp",
      href: "/dat-lich",
      buttons: [
        { label: "Xem khóa A0–A2, B1, B2", href: "/tieng-phap" },
        { label: "Luyện Campus France Speaking", href: "/tieng-phap" },
      ],
    },
    blocks: [
      { type: "p", text: "“Em cần học bao lâu để đạt A2, B1 hay B2?” là một trong những câu hỏi được hỏi nhiều nhất. Câu trả lời thành thật là: còn tùy. Nó phụ thuộc vào nền tảng hiện tại của bạn, số giờ học mỗi tuần, mức độ tự học, mục tiêu du học và chất lượng chương trình bạn theo học. Hai người cùng bắt đầu từ con số 0 vẫn có thể tiến bộ với tốc độ rất khác nhau." },
      { type: "p", text: "Tuy vậy, khung tham chiếu CEFR (khung năng lực ngoại ngữ chung châu Âu) cho chúng ta một con số tương đối đáng tin về “số giờ học có hướng dẫn” cần thiết cho từng trình độ. Đây là con số để bạn lập kế hoạch thực tế — không phải lời hứa." },
      { type: "h2", text: "Bảng số giờ tham khảo theo trình độ" },
      { type: "p", text: "Số giờ dưới đây là giờ học có hướng dẫn (học với giáo viên, lớp live, có chữa bài và feedback), tính từ trình độ A0 — tức bắt đầu từ con số 0." },
      {
        type: "table",
        headers: ["Trình độ", "Tổng giờ từ A0", "Nếu đã có level trước", "Mục tiêu chính"],
        rows: [
          ["A1", "80–100 giờ", "—", "Giao tiếp rất cơ bản"],
          ["A2", "180–200 giờ", "Từ A1: +80–100 giờ", "Giao tiếp đời sống đơn giản"],
          ["B1", "350–400 giờ", "Từ A2: +150–200 giờ", "Giao tiếp độc lập, trình bày kế hoạch học tập & nghề nghiệp"],
          ["B2", "500–600 giờ", "Từ B1: +180–260 giờ", "Học thuật, phỏng vấn, lập luận, học bằng tiếng Pháp"],
        ],
      },
      { type: "p", text: "Có thể thấy: càng lên cao, mỗi bậc càng cần nhiều giờ hơn. Đi từ A1 lên A2 “nhẹ” hơn nhiều so với đi từ B1 lên B2. Đây là lý do vì sao lời hứa “đạt B2 trong vài tháng từ con số 0” gần như không thực tế." },
      { type: "h2", text: "A1 — Nền tảng ban đầu", id: "a1" },
      { type: "p", text: "Ở A1, bạn có thể tự giới thiệu bản thân, nói về gia đình, sở thích, trường học; hỏi và trả lời những câu rất đơn giản; viết tin nhắn hoặc email ngắn. A1 là bước khởi động quan trọng, nhưng chưa đủ để tự tin phỏng vấn hay sống độc lập tại Pháp." },
      { type: "h2", text: "A2 — Đủ cho đời sống cơ bản", id: "a2" },
      { type: "p", text: "Ở A2, bạn giao tiếp được trong các tình huống quen thuộc: mua sắm, hỏi đường, đặt lịch hẹn, đi lại; viết email đơn giản; nói về kế hoạch gần. A2 phù hợp cho đời sống hằng ngày, nhưng chưa đủ nếu bạn muốn học bằng tiếng Pháp hoặc trả lời phỏng vấn chuyên sâu." },
      { type: "h2", text: "B1 — Bước quan trọng cho Campus France", id: "b1" },
      { type: "p", text: "Ở B1, bạn có thể trình bày về bản thân, quá trình học tập, lý do chọn Pháp, chọn ngành, chọn trường; viết email và đoạn văn có cấu trúc; giao tiếp độc lập hơn. Đây là mức rất có ý nghĩa cho phỏng vấn Campus France và cho hồ sơ du học." },
      { type: "h2", text: "B2 — Sẵn sàng học bằng tiếng Pháp", id: "b2" },
      { type: "p", text: "Ở B2, bạn nói và viết có lập luận, giải thích quan điểm rõ ràng, hiểu được nội dung học thuật phức tạp hơn; viết motivation, email học thuật, bài luận ngắn; trả lời phỏng vấn chuyên sâu. B2 là mức thực tế cho licence, master, grande école hoặc các chương trình học hoàn toàn bằng tiếng Pháp." },
      { type: "h2", text: "“Giờ học có hướng dẫn” khác “giờ tự học” như thế nào?" },
      { type: "p", text: "Số giờ trong bảng trên là giờ học có hướng dẫn — học với giáo viên, lớp live, mentor, có correction và feedback. Đây là phần giúp bạn sửa lỗi và tiến bộ đúng hướng." },
      { type: "p", text: "Giờ tự học là phần bạn tự làm thêm: học từ vựng, luyện nghe, đọc, làm bài tập, luyện nói, xem video, ôn lại bài. Để tiến bộ tốt, ngoài giờ học live, bạn nên có thêm khoảng 2–3 giờ tự học mỗi tuần. Tự học không thay thế giờ có hướng dẫn, nhưng làm cho mỗi giờ học live hiệu quả hơn nhiều." },
      { type: "h2", text: "Timeline thực tế (nếu học đều)" },
      { type: "ul", items: [
        "A0 → A1: khoảng 3–4 tháng.",
        "A1 → A2: khoảng 3–4 tháng.",
        "A2 → B1: khoảng 6–9 tháng.",
        "B1 → B2: khoảng 6–12 tháng.",
      ] },
      { type: "p", text: "Cộng lại, một lộ trình phổ biến sẽ là: từ A0 lên B1 thường cần khoảng 12–18 tháng; từ A0 lên B2 thường cần khoảng 18–30 tháng. Nếu học intensive và tự học nhiều, bạn có thể nhanh hơn — nhưng không nên xem đó là điều chắc chắn, và càng không nên bắt đầu quá sát hạn nộp hồ sơ." },
      { type: "quote", text: "Con số quan trọng không phải “bao lâu là nhanh nhất”, mà “bắt đầu sớm đến mức nào để kịp mục tiêu du học của bạn”." },
      { type: "h2", text: "Bạn cần trình độ nào cho du học Pháp?" },
      { type: "p", text: "Nếu bạn học chương trình bằng tiếng Anh, hồ sơ có thể không yêu cầu tiếng Pháp — nhưng bạn vẫn nên có ít nhất A2/B1 để sống tại Pháp: làm giấy tờ, thuê nhà, mở tài khoản ngân hàng, bảo hiểm, đăng ký hỗ trợ nhà ở (CAF), đi khám bệnh. Nếu bạn học chương trình bằng tiếng Pháp, B2 thường là mục tiêu thực tế hơn." },
      { type: "p", text: "Với phỏng vấn Campus France, bạn cần biết nói về bản thân, ngành học, lý do chọn Pháp, trường học và kế hoạch nghề nghiệp. Vì vậy, học tiếng Pháp cho du học không nên chỉ là học ngữ pháp — mà nên học theo tình huống thực tế bạn sẽ gặp." },
      { type: "h2", text: "Kết luận" },
      { type: "p", text: "Học tiếng Pháp cần thời gian, và điều đó hoàn toàn bình thường. Nếu bắt đầu từ con số 0, đừng tin vào lời hứa “B2 trong 3 tháng”. Điều quan trọng là có lộ trình đúng với mục tiêu: A2 cho đời sống, B1 cho Campus France và giao tiếp học thuật, B2 cho học tập bằng tiếng Pháp. Hãy chọn khóa phù hợp với trình độ hiện tại và mục tiêu du học của bạn." },
    ],
  },
  {
    slug: "du-hoc-phap-khong-chi-la-nop-ho-so",
    category: "Chọn ngành & trường",
    title: "Du học Pháp không chỉ là nộp hồ sơ: 5 điều cần chuẩn bị trước khi apply",
    seoTitle: "Du học Pháp cần chuẩn bị gì? 5 bước trước khi nộp hồ sơ (2026)",
    description:
      "Một hồ sơ du học Pháp tốt cần có logic: chọn ngành trước trường, câu chuyện hồ sơ, CV & motivation letter, Campus France và kỹ năng thật. Hướng dẫn 5 bước.",
    readMinutes: 7,
    updated: "2026-06",
    cta: {
      text: "Bạn muốn biết hồ sơ của mình đang thiếu gì? Làm diagnostic miễn phí để nhận checklist và gợi ý lộ trình du học Pháp.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Nhiều bạn nghĩ du học Pháp bắt đầu bằng việc tìm trường, nộp hồ sơ và chờ kết quả. Nhưng trên thực tế, một hồ sơ tốt không chỉ là bộ giấy tờ đầy đủ. Một hồ sơ du học Pháp cần có logic." },
      { type: "p", text: "Logic đó trả lời được các câu hỏi: Vì sao bạn chọn Pháp? Vì sao bạn chọn ngành này? Vì sao trường/chương trình này phù hợp với bạn? Bạn đã chuẩn bị gì cho ngành học? Kế hoạch học tập và nghề nghiệp của bạn có thực tế không? Tiếng Pháp hoặc tiếng Anh của bạn có đủ để học và sống tại Pháp không?" },
      { type: "quote", text: "Nếu chỉ viết motivation letter chung chung như “em yêu nước Pháp”, “em muốn học ở môi trường quốc tế” — hồ sơ sẽ khó thuyết phục." },
      { type: "h2", text: "1. Chọn ngành trước khi chọn trường" },
      { type: "p", text: "Nhiều bạn bắt đầu bằng câu hỏi: “Trường nào tốt ở Pháp?”. Nhưng câu hỏi đúng hơn là: “Ngành nào phù hợp với hồ sơ, năng lực, ngân sách và mục tiêu nghề nghiệp của mình?”" },
      { type: "p", text: "Cùng là Business, nhưng có nhiều hướng khác nhau: management, finance, marketing, luxury, business analytics, entrepreneurship. Cùng là Data/AI, nhưng có thể là data science, computer science, business analytics, AI engineering hoặc applied statistics. Nếu chọn sai ngành, motivation letter sẽ yếu, phỏng vấn Campus France cũng khó trả lời rõ ràng." },
      { type: "h2", text: "2. Xây câu chuyện hồ sơ" },
      { type: "p", text: "Một hồ sơ tốt cần có câu chuyện. Ví dụ: “Em học kinh tế, từng làm project phân tích dữ liệu bán hàng, nhận ra mình muốn đi sâu vào Business Analytics. Vì vậy em chọn chương trình Master tại Pháp có kết hợp business, data và internship.” Câu chuyện này rõ hơn nhiều so với: “Em muốn học Business vì đây là ngành có nhiều cơ hội.”" },
      { type: "ul", items: ["Quá khứ: bạn đã học/làm gì?", "Hiện tại: bạn đang thiếu gì và muốn phát triển gì?", "Tương lai: chương trình tại Pháp giúp bạn đi đến đâu?"] },
      { type: "h2", text: "3. Chuẩn bị CV và motivation letter đúng cách" },
      { type: "p", text: "CV du học không giống CV xin việc thông thường. CV cần thể hiện: học lực, project, kỹ năng, hoạt động liên quan, ngoại ngữ, và lý do bạn phù hợp với chương trình. Motivation letter không nên chỉ khen nước Pháp hoặc khen trường — nó cần giải thích vì sao chương trình đó phù hợp với bạn, và vì sao bạn là ứng viên phù hợp với chương trình." },
      { type: "h2", text: "4. Chuẩn bị Campus France interview" },
      { type: "p", text: "Campus France interview không phải để “học thuộc lòng”. Mục tiêu là kiểm tra xem kế hoạch học tập của bạn có rõ ràng, nhất quán và trung thực không. Bạn nên chuẩn bị: giới thiệu bản thân, lý do chọn Pháp, lý do chọn ngành, lý do chọn trường, kế hoạch tài chính, kế hoạch sau tốt nghiệp, và sự liên quan giữa ngành học trước đây và ngành muốn học. Câu trả lời tốt là câu trả lời cá nhân hóa, không phải câu trả lời mẫu." },
      { type: "h2", text: "5. Chuẩn bị kỹ năng thật" },
      { type: "p", text: "Nếu bạn apply các ngành như Data, AI, Business Analytics, Engineering hoặc Finance, chỉ có bảng điểm đôi khi chưa đủ. Bạn có thể làm hồ sơ mạnh hơn bằng một portfolio nhỏ: một project phân tích dữ liệu, một dashboard, một GitHub repository, một bài trình bày project. Điều này chứng minh rằng bạn không chỉ “muốn học ngành này”, mà đã bắt đầu chuẩn bị nghiêm túc." },
      { type: "h2", text: "Kết luận" },
      { type: "p", text: "Du học Pháp không chỉ là nộp hồ sơ. Đó là quá trình xây một lộ trình học tập và nghề nghiệp rõ ràng. Nếu bạn chưa biết bắt đầu từ đâu, hãy bắt đầu bằng việc kiểm tra hồ sơ hiện tại: bạn mạnh ở đâu, thiếu gì, ngành nào phù hợp, có cần tiếng Pháp không, có cần portfolio không, và timeline apply nên bắt đầu khi nào." },
    ],
  },
  {
    slug: "campus-france-hoi-gi",
    category: "Campus France",
    title: "Campus France hỏi gì trong buổi phỏng vấn? 5 nhóm câu hỏi và cách trả lời",
    seoTitle: "Campus France hỏi gì? 5 nhóm câu hỏi phỏng vấn & cách trả lời (2026)",
    description:
      "Campus France không hỏi khó — họ kiểm tra kế hoạch của bạn có logic không. 5 nhóm câu hỏi thường gặp, ví dụ trả lời tốt/yếu và 7 lỗi cần tránh.",
    readMinutes: 8,
    updated: "2026-06",
    cta: {
      text: "Bạn muốn luyện Campus France interview theo chính hồ sơ của mình? Đặt lịch diagnostic để được xem lộ trình chuẩn bị.",
      label: "Đặt lịch diagnostic 30 phút",
      href: "/dat-lich",
    },
    blocks: [
      { type: "p", text: "Phỏng vấn Campus France là bước khiến nhiều học sinh, sinh viên lo lắng: sợ bị hỏi khó, sợ trả lời sai, không biết nên trả lời bằng tiếng Việt, tiếng Anh hay tiếng Pháp. Thực tế, điều quan trọng nhất không phải là học thuộc một câu trả lời hoàn hảo — mà là hiểu rõ chính hồ sơ của mình." },
      { type: "p", text: "Campus France thường muốn hiểu: bạn là ai, bạn muốn học gì, vì sao chọn Pháp, vì sao chọn chương trình đó, kế hoạch tài chính có hợp lý không, và kế hoạch học tập – nghề nghiệp có logic không." },
      { type: "h2", text: "Nhóm 1: Giới thiệu bản thân" },
      { type: "p", text: "Bạn có thể được hỏi: “Em hãy giới thiệu về bản thân”, “Em đang học gì?”, “Vì sao em muốn tiếp tục học lên?”. Cách trả lời tốt là ngắn gọn, rõ ràng, liên quan đến mục tiêu học tập. Ví dụ: “Em đang học ngành kinh tế và quan tâm đến phân tích dữ liệu trong kinh doanh. Trong quá trình học, em nhận ra mình muốn phát triển kỹ năng data để làm việc trong lĩnh vực business analytics. Vì vậy em tìm chương trình Master tại Pháp kết hợp giữa management và data.”" },
      { type: "h2", text: "Nhóm 2: Vì sao chọn Pháp?" },
      { type: "p", text: "Câu trả lời yếu: “Vì Pháp đẹp, văn hóa tốt, giáo dục phát triển.” Câu trả lời tốt hơn: “Em chọn Pháp vì Pháp có nhiều chương trình Master phù hợp với định hướng của em, đặc biệt là các chương trình kết hợp lý thuyết, thực hành và internship. Em cũng muốn học thêm tiếng Pháp để hòa nhập tốt hơn.” Bạn không cần nói quá — hãy nói thật và có logic." },
      { type: "h2", text: "Nhóm 3: Vì sao chọn ngành này?" },
      { type: "p", text: "Đây là phần rất quan trọng. Hãy kết nối ngành học với: quá trình học trước đây, project đã làm, kinh nghiệm thực tập/làm việc, mục tiêu nghề nghiệp và kỹ năng bạn muốn phát triển. Ví dụ với Data/AI: “Em đã bắt đầu học Python và làm một project nhỏ về phân tích dữ liệu bán hàng. Tuy nhiên, em muốn học bài bản hơn về data analysis, machine learning và ứng dụng thực tế, nên em chọn chương trình này.”" },
      { type: "h2", text: "Nhóm 4: Vì sao chọn trường/chương trình này?" },
      { type: "p", text: "Không nên chỉ nói “vì trường nổi tiếng”. Nên nói cụ thể: chương trình có môn học phù hợp, có internship, có project, có định hướng ngành bạn muốn, thành phố phù hợp ngân sách, ngôn ngữ học phù hợp. Ví dụ: “Em chọn chương trình này vì curriculum có các môn về data analytics, business intelligence và project thực tế — phù hợp với mục tiêu làm việc trong lĩnh vực business analytics sau khi tốt nghiệp.”" },
      { type: "h2", text: "Nhóm 5: Kế hoạch sau khi học" },
      { type: "p", text: "Bạn không cần cam kết cứng nhắc, nhưng cần có định hướng hợp lý. Ví dụ: “Sau khi tốt nghiệp, em muốn tích lũy kinh nghiệm trong lĩnh vực data/business analytics. Về dài hạn, em muốn làm ở môi trường quốc tế hoặc quay về Việt Nam làm trong các công ty có nhu cầu phân tích dữ liệu và chuyển đổi số.”" },
      { type: "h2", text: "7 lỗi cần tránh" },
      { type: "ul", items: ["Học thuộc câu trả lời mẫu", "Trả lời quá chung chung", "Không nhớ tên chương trình/trường", "Không biết chương trình học môn gì", "Không giải thích được vì sao chọn ngành", "Nói quá về tài chính hoặc kế hoạch nghề nghiệp", "Motivation letter và câu trả lời phỏng vấn không khớp nhau"] },
      { type: "h2", text: "Kết luận" },
      { type: "p", text: "Campus France interview không phải là một bài thi mẹo. Đây là lúc bạn chứng minh rằng kế hoạch học tập của mình rõ ràng, trung thực và có sự chuẩn bị. Nếu bạn chuẩn bị tốt từ đầu — chọn ngành đúng, chọn trường hợp lý, motivation letter có logic — phỏng vấn sẽ dễ hơn rất nhiều." },
    ],
  },
  {
    slug: "hoc-tieng-anh-o-phap-co-can-tieng-phap",
    category: "Tiếng Pháp",
    title: "Học chương trình tiếng Anh ở Pháp có cần biết tiếng Pháp không?",
    seoTitle: "Du học Pháp bằng tiếng Anh có cần tiếng Pháp không? Trả lời thẳng",
    description:
      "Học bằng tiếng Anh tại Pháp không bắt buộc tiếng Pháp trong hồ sơ — nhưng rất cần cho đời sống, internship và Campus France. Nên học đến A1/A2 hay B1? Hướng dẫn cụ thể.",
    readMinutes: 6,
    updated: "2026-06",
    cta: {
      text: "Bạn chưa biết mình cần học tiếng Pháp đến mức nào? Làm bài test trình độ và nhận gợi ý lộ trình học phù hợp.",
      label: "Test trình độ tiếng Pháp",
      href: "/tieng-phap",
    },
    blocks: [
      { type: "p", text: "Nhiều bạn muốn du học Pháp nhưng lo lắng vì chưa biết tiếng Pháp. Tin tốt là hiện nay có nhiều chương trình tại Pháp được giảng dạy bằng tiếng Anh, đặc biệt ở bậc Master, business school, engineering school hoặc các ngành quốc tế." },
      { type: "quote", text: "Câu hỏi không nên chỉ là “có bắt buộc biết tiếng Pháp không?” — mà là “mình cần tiếng Pháp đến mức nào để học, sống và hòa nhập tốt hơn tại Pháp?”" },
      { type: "h2", text: "Nếu chương trình học bằng tiếng Anh" },
      { type: "p", text: "Bạn có thể không cần tiếng Pháp ở mức học thuật ngay từ đầu. Nhưng tiếng Pháp vẫn rất hữu ích cho đời sống hằng ngày:" },
      { type: "ul", items: ["Thuê nhà, ngân hàng, bảo hiểm", "Đi khám bệnh, siêu thị, hành chính", "Giao tiếp với người Pháp", "Tìm internship hoặc job étudiant"] },
      { type: "p", text: "Nếu bạn hoàn toàn không biết tiếng Pháp, những tháng đầu tại Pháp có thể khó khăn hơn đáng kể." },
      { type: "h2", text: "Tiếng Pháp giúp ích cho Campus France" },
      { type: "p", text: "Ngay cả khi học bằng tiếng Anh, bạn vẫn nên biết cách nói đơn giản về: bản thân, ngành học, lý do chọn Pháp, lý do chọn trường, kế hoạch sau tốt nghiệp. Bạn không cần nói hoàn hảo — nhưng nếu thể hiện rằng mình có chuẩn bị tiếng Pháp, điều đó cho thấy bạn nghiêm túc với kế hoạch học tập và hòa nhập." },
      { type: "h2", text: "Nên học đến trình độ nào?" },
      { type: "ul", items: ["Học chương trình tiếng Anh: nên có ít nhất nền tảng A1/A2 để sinh hoạt cơ bản.", "Muốn internship hoặc làm thêm: hướng đến A2/B1 trở lên, tùy ngành và thành phố.", "Học chương trình tiếng Pháp: kiểm tra yêu cầu cụ thể của trường — thường cần TCF hoặc DELF ở mức phù hợp (nhiều trường yêu cầu B2)."] },
      { type: "h2", text: "Nên học gì trước khi đi?" },
      { type: "p", text: "Thay vì học quá nhiều ngữ pháp rời rạc, hãy học theo tình huống: giới thiệu bản thân, thuê nhà, mở tài khoản ngân hàng, hỏi đường, đi khám bệnh, viết email đơn giản, nói về ngành học và kế hoạch học tập. Đây là những thứ bạn sẽ thật sự dùng." },
      { type: "h2", text: "Kết luận" },
      { type: "p", text: "Bạn có thể học bằng tiếng Anh tại Pháp, nhưng tiếng Pháp vẫn là một lợi thế lớn. Tiếng Pháp không chỉ để “đậu hồ sơ” — nó giúp bạn sống tự tin hơn, hiểu môi trường hơn và có thêm cơ hội sau khi sang Pháp." },
    ],
  },
  {
    slug: "portfolio-master-data-ai-phap",
    category: "AI/Data Portfolio",
    title: "Apply Master Data/AI ở Pháp: vì sao nên có portfolio trước khi nộp hồ sơ?",
    seoTitle: "Apply Master Data/AI ở Pháp cần gì? Portfolio là lợi thế lớn nhất",
    description:
      "Hồ sơ Data/AI không nên chỉ có bảng điểm. Portfolio là gì, vì sao giúp motivation letter thuyết phục hơn, chọn project theo ngành và 5 điều không nên làm.",
    readMinutes: 7,
    updated: "2026-06",
    cta: {
      text: "Bạn muốn biết project nào phù hợp với ngành mình muốn apply? Nhận roadmap AI/Data portfolio miễn phí.",
      label: "Xem chương trình AI/Data Portfolio",
      href: "/ai-data-portfolio",
    },
    blocks: [
      { type: "p", text: "Nếu bạn muốn apply ngành Data Science, AI, Computer Science, Business Analytics hoặc Finance tại Pháp, hồ sơ của bạn không nên chỉ có bảng điểm và motivation letter. Một portfolio nhỏ nhưng làm tốt có thể giúp hồ sơ rõ ràng và thuyết phục hơn." },
      { type: "h2", text: "Portfolio là gì?" },
      { type: "p", text: "Portfolio là tập hợp các project thể hiện bạn đã thực hành một kỹ năng nào đó. Với ngành Data/AI, portfolio có thể gồm: GitHub repository, notebook phân tích dữ liệu, dashboard, báo cáo project, slide trình bày, và phần mô tả project trong CV. Portfolio không cần quá phức tạp — quan trọng là project rõ ràng, có mục tiêu, có dữ liệu, có phân tích và có kết luận." },
      { type: "h2", text: "Vì sao portfolio giúp hồ sơ mạnh hơn?" },
      { type: "quote", text: "Vì nó trả lời câu hỏi: “Bạn có thật sự hiểu ngành mình muốn học không?”" },
      { type: "p", text: "Nếu bạn nói muốn học Data Science nhưng chưa từng làm project nào, motivation letter dễ bị chung chung. Nếu có một project nhỏ, bạn nói được cụ thể: dùng dữ liệu gì, xử lý vấn đề gì, học được gì, project liên quan thế nào đến ngành muốn học, và bạn muốn học tiếp kỹ năng gì ở chương trình Master." },
      { type: "h2", text: "Chọn project theo ngành" },
      { type: "ul", items: ["Business Analytics: phân tích khách hàng, doanh thu, hành vi mua hàng, dashboard bán hàng", "Finance: phân tích danh mục đầu tư, rủi ro, biến động giá", "Energy: phân tích giá điện, dầu, nhu cầu năng lượng", "Marketing: phân tích chiến dịch, conversion, customer segmentation", "Hospitality: phân tích booking khách sạn, review khách hàng, mùa vụ du lịch", "AI/NLP: sentiment analysis, text classification, recommendation đơn giản"] },
      { type: "h2", text: "Một project tốt cần có" },
      { type: "ul", items: ["Câu hỏi rõ ràng và dữ liệu phù hợp", "Bước làm sạch dữ liệu và phân tích", "Biểu đồ và kết luận", "README dễ hiểu + phần “what I learned”", "Liên kết với ngành học bạn muốn apply"] },
      { type: "h2", text: "Không nên làm" },
      { type: "ul", items: ["Copy project mẫu mà không hiểu", "Làm project quá phức tạp nhưng không giải thích được", "Dùng AI tạo toàn bộ code mà không biết code chạy thế nào", "Đưa project vào CV nhưng không chuẩn bị cách nói về nó", "Chọn project không liên quan đến ngành apply"] },
      { type: "h2", text: "Kết luận" },
      { type: "p", text: "Portfolio không thay thế bảng điểm, ngoại ngữ hay motivation letter. Nhưng nó giúp hồ sơ của bạn có bằng chứng cụ thể hơn. Đặc biệt với ngành Data/AI, Business Analytics, Finance hoặc Engineering, một portfolio tốt giúp bạn kể câu chuyện hồ sơ rõ ràng hơn rất nhiều." },
    ],
  },
  {
    slug: "nuoc-phap-khong-chi-co-paris",
    category: "Chọn ngành & trường",
    title: "Nước Pháp không chỉ có Paris — Vì sao nhiều sinh viên chọn Pháp để du học?",
    seoTitle: "Vì sao chọn du học Pháp? Không chỉ có Paris (2026)",
    description:
      "Pháp là điểm đến học tập nghiêm túc với hệ thống giáo dục lâu đời và nhiều thành phố sinh viên ngoài Paris: Lyon, Lille, Toulouse, Bordeaux, Grenoble. Vì sao nên cân nhắc?",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Bạn đang cân nhắc du học Pháp và muốn biết ngành/trường nào phù hợp với mình? Làm diagnostic miễn phí để nhận gợi ý lộ trình.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Khi nhắc đến Pháp, nhiều người thường nghĩ ngay đến Paris, tháp Eiffel, thời trang, nghệ thuật và những con phố cổ kính. Nhưng với sinh viên quốc tế, Pháp còn là một điểm đến học tập nghiêm túc, có hệ thống giáo dục lâu đời, nhiều ngành học đa dạng và môi trường sống mang tính quốc tế cao." },
      { type: "p", text: "Một trong những lý do khiến Pháp được nhiều sinh viên lựa chọn là sự cân bằng giữa chất lượng học tập và trải nghiệm sống. Tại Pháp, sinh viên không chỉ học kiến thức chuyên môn, mà còn học cách tự lập, thích nghi với môi trường mới, giao tiếp trong bối cảnh đa văn hóa và xây dựng tư duy độc lập." },
      { type: "h2", text: "Không chỉ là Paris" },
      { type: "p", text: "Pháp cũng có nhiều thành phố sinh viên ngoài Paris như Lyon, Lille, Toulouse, Bordeaux, Nantes, Grenoble, Montpellier hay Strasbourg. Mỗi thành phố có một nhịp sống riêng, chi phí sinh hoạt khác nhau và thế mạnh đào tạo khác nhau. Vì vậy, chọn Pháp không có nghĩa là chỉ chọn Paris. Đôi khi, một thành phố nhỏ hơn lại phù hợp hơn với ngân sách, ngành học và phong cách sống của sinh viên." },
      { type: "h2", text: "Một hành trình cần chuẩn bị kỹ" },
      { type: "p", text: "Du học Pháp là một hành trình cần chuẩn bị kỹ. Việc chọn ngành, chọn trường, chuẩn bị hồ sơ, viết motivation letter, chứng minh kế hoạch học tập và luyện phỏng vấn đều cần có logic rõ ràng." },
      { type: "quote", text: "Một hồ sơ tốt không chỉ trả lời câu hỏi “em muốn đi Pháp”, mà phải giải thích được “vì sao Pháp phù hợp với em”." },
      { type: "p", text: "Với những bạn đang cân nhắc du học, Pháp có thể là một lựa chọn rất đáng nghiên cứu — không chỉ vì hình ảnh lãng mạn của đất nước này, mà vì cơ hội học tập, phát triển bản thân và mở rộng góc nhìn quốc tế." },
    ],
  },
  {
    slug: "cuoc-song-sinh-vien-tai-phap",
    category: "Cuộc sống ở Pháp",
    title: "Cuộc sống sinh viên tại Pháp có thật sự dễ dàng?",
    seoTitle: "Cuộc sống sinh viên ở Pháp: thử thách và cách chuẩn bị",
    description:
      "Nhà ở, thủ tục hành chính, ngôn ngữ — 3 thử thách lớn nhất của sinh viên mới sang Pháp và cách chuẩn bị trước để giảm áp lực khi đặt chân đến.",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Muốn chuẩn bị sẵn sàng cho cuộc sống tại Pháp — không chỉ cho hồ sơ? Tải checklist du học Pháp 2026, có phần before-departure đầy đủ.",
      label: "Tải checklist du học Pháp 2026",
      href: "/cam-nang",
    },
    blocks: [
      { type: "p", text: "Nhiều bạn hình dung du học Pháp là một hành trình rất đẹp: đi học trong những khuôn viên cổ kính, cuối tuần dạo phố, uống cà phê, đi bảo tàng và khám phá châu Âu. Những điều đó có thể có thật, nhưng cuộc sống sinh viên tại Pháp cũng có nhiều thử thách mà bạn nên chuẩn bị trước." },
      { type: "h2", text: "Thử thách 1: Nhà ở" },
      { type: "p", text: "Tại các thành phố lớn, việc tìm được chỗ ở phù hợp về giá, vị trí và giấy tờ không phải lúc nào cũng dễ. Sinh viên cần chuẩn bị hồ sơ thuê nhà, hiểu các loại hình nhà ở và chủ động tìm kiếm từ sớm." },
      { type: "h2", text: "Thử thách 2: Thủ tục hành chính" },
      { type: "p", text: "Khi mới sang Pháp, sinh viên thường phải làm quen với nhiều việc như mở tài khoản ngân hàng, đăng ký bảo hiểm, hoàn tất giấy tờ cư trú, đăng ký hỗ trợ nhà ở, mua sim điện thoại và làm các thủ tục cần thiết cho cuộc sống hằng ngày. Những việc này có thể mất thời gian, đặc biệt nếu bạn chưa quen với tiếng Pháp." },
      { type: "h2", text: "Thử thách 3: Ngôn ngữ" },
      { type: "p", text: "Dù học chương trình bằng tiếng Anh, bạn vẫn nên có nền tảng tiếng Pháp cơ bản để giao tiếp trong đời sống: đi siêu thị, thuê nhà, đặt lịch hẹn, hỏi đường, làm thêm hoặc trao đổi với các cơ quan hành chính." },
      { type: "quote", text: "Chính những khó khăn này lại giúp sinh viên trưởng thành rất nhanh. Du học Pháp không chỉ là một tấm bằng — đó là quá trình học cách tự giải quyết vấn đề." },
      { type: "p", text: "Nếu chuẩn bị tốt từ trước khi đi, bạn sẽ giảm được rất nhiều áp lực khi đặt chân đến Pháp." },
    ],
  },
  {
    slug: "hoc-o-paris-hay-thanh-pho-khac",
    category: "Chọn ngành & trường",
    title: "Học ở Paris hay thành phố khác của Pháp?",
    seoTitle: "Nên du học ở Paris hay thành phố khác của Pháp?",
    description:
      "Paris hay Lyon, Toulouse, Bordeaux? Cách chọn thành phố du học Pháp theo ngành học, ngân sách, cơ hội thực tập và phong cách sống — thay vì chỉ nhìn danh tiếng.",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Chưa biết thành phố và trường nào phù hợp với hồ sơ của mình? Làm diagnostic miễn phí để được gợi ý school strategy.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Paris là thành phố nổi tiếng nhất của Pháp và cũng là nơi nhiều sinh viên quốc tế mơ ước. Tuy nhiên, khi chọn nơi du học, bạn không nên chỉ nhìn vào danh tiếng của thành phố. Điều quan trọng hơn là thành phố đó có phù hợp với ngành học, ngân sách, phong cách sống và mục tiêu nghề nghiệp của bạn hay không." },
      { type: "h2", text: "Lợi thế của Paris" },
      { type: "p", text: "Paris có lợi thế lớn về cơ hội, mạng lưới, sự kiện, công ty, trường học và môi trường quốc tế. Nếu bạn học các ngành như kinh doanh, thời trang, nghệ thuật, truyền thông, khoa học xã hội hoặc muốn tiếp cận nhiều cơ hội thực tập, Paris có thể là một lựa chọn hấp dẫn. Tuy nhiên, chi phí sinh hoạt tại Paris thường cao hơn, đặc biệt là tiền nhà." },
      { type: "h2", text: "Các thành phố khác" },
      { type: "p", text: "Các thành phố như Lyon, Toulouse, Lille, Bordeaux, Nantes, Grenoble, Montpellier hay Strasbourg cũng có rất nhiều điểm mạnh. Một số thành phố có chi phí sống dễ chịu hơn, môi trường sinh viên thân thiện hơn và nhịp sống bớt áp lực hơn. Với nhiều bạn, học ở một thành phố ngoài Paris giúp dễ hòa nhập, tập trung học tập và quản lý tài chính tốt hơn." },
      { type: "h2", text: "Những câu hỏi nên tự đặt ra" },
      { type: "ul", items: ["Ngành học của mình mạnh ở đâu?", "Trường có liên kết doanh nghiệp không?", "Thành phố có nhiều cơ hội thực tập không?", "Chi phí thuê nhà có phù hợp với ngân sách gia đình không?", "Mình thích một môi trường năng động hay yên tĩnh hơn?"] },
      { type: "quote", text: "Paris không phải lúc nào cũng là lựa chọn tốt nhất, và thành phố nhỏ hơn không có nghĩa là ít cơ hội hơn. Một lựa chọn tốt là lựa chọn phù hợp với hồ sơ, mục tiêu và khả năng tài chính của bạn." },
    ],
  },
  {
    slug: "5-dieu-chuan-bi-truoc-khi-sang-phap",
    category: "Visa Readiness",
    title: "5 điều bạn nên chuẩn bị trước khi sang Pháp du học",
    seoTitle: "Chuẩn bị gì trước khi sang Pháp du học? 5 điều quan trọng",
    description:
      "Du học Pháp không bắt đầu từ ngày lên máy bay. 5 điều cần chuẩn bị trước: định hướng học tập, hồ sơ, tài chính, ngôn ngữ và tâm lý.",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Muốn biết mình đang thiếu bước nào trước khi sang Pháp? Đặt lịch diagnostic 30 phút để cùng rà soát lộ trình.",
      label: "Đặt lịch diagnostic 30 phút",
      href: "/dat-lich",
    },
    blocks: [
      { type: "p", text: "Du học Pháp không bắt đầu từ ngày bạn lên máy bay. Hành trình này nên được chuẩn bị từ nhiều tháng trước đó, cả về hồ sơ, tài chính, ngôn ngữ và tâm lý." },
      { type: "h2", text: "1. Định hướng học tập" },
      { type: "p", text: "Bạn nên hiểu rõ vì sao mình chọn ngành này, vì sao chọn Pháp, vì sao chọn trường hoặc chương trình đó. Đây là phần rất quan trọng khi viết motivation letter và khi trả lời phỏng vấn." },
      { type: "h2", text: "2. Hồ sơ" },
      { type: "p", text: "Một bộ hồ sơ du học không chỉ là tập hợp giấy tờ. Hồ sơ cần có câu chuyện rõ ràng: quá trình học tập trước đây, điểm mạnh, kinh nghiệm, mục tiêu học tập và kế hoạch sau khi tốt nghiệp. Nếu các phần này không liên kết với nhau, hồ sơ sẽ dễ bị chung chung." },
      { type: "h2", text: "3. Tài chính" },
      { type: "p", text: "Bạn nên lập ngân sách thực tế cho học phí, nhà ở, ăn uống, đi lại, bảo hiểm, chi phí ban đầu và các khoản phát sinh. Chi phí sống có thể thay đổi rất nhiều tùy thành phố." },
      { type: "h2", text: "4. Ngôn ngữ" },
      { type: "p", text: "Dù học bằng tiếng Anh hay tiếng Pháp, bạn vẫn nên chuẩn bị khả năng giao tiếp cơ bản để không bị quá phụ thuộc vào người khác khi mới sang." },
      { type: "h2", text: "5. Tâm lý" },
      { type: "p", text: "Du học không phải lúc nào cũng dễ. Bạn có thể gặp áp lực, cô đơn, khó khăn hành chính hoặc khác biệt văn hóa. Nhưng nếu đã chuẩn bị trước, bạn sẽ bình tĩnh hơn và biết cách xử lý từng vấn đề." },
      { type: "quote", text: "Chuẩn bị kỹ không làm hành trình du học trở nên hoàn hảo, nhưng sẽ giúp bạn bắt đầu với tâm thế vững vàng hơn." },
    ],
  },
  {
    slug: "van-hoa-phap-khac-viet-nam",
    category: "Cuộc sống ở Pháp",
    title: "Văn hóa Pháp khác Việt Nam như thế nào?",
    seoTitle: "Văn hóa Pháp khác Việt Nam thế nào? Điều sinh viên nên biết",
    description:
      "Tự lập, tư duy phản biện, tôn trọng riêng tư, nhịp sống hành chính — những khác biệt văn hóa Pháp – Việt mà sinh viên nên hiểu trước để dễ thích nghi.",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Muốn chuẩn bị cả về tâm lý và kỹ năng hòa nhập, không chỉ hồ sơ? Bắt đầu bằng một buổi diagnostic miễn phí.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Một phần quan trọng của du học là học cách sống trong một nền văn hóa mới. Pháp và Việt Nam có nhiều điểm khác biệt trong giao tiếp, học tập, làm việc và đời sống hằng ngày. Nếu hiểu trước những khác biệt này, sinh viên sẽ dễ thích nghi hơn." },
      { type: "h2", text: "Sự tự lập được đề cao" },
      { type: "p", text: "Ở Pháp, sinh viên thường phải chủ động tìm thông tin, tự quản lý lịch học, tự liên hệ với trường, tự làm giấy tờ và tự chịu trách nhiệm cho kế hoạch của mình. Giáo viên hoặc nhà trường có thể hỗ trợ, nhưng họ sẽ không theo sát từng bước như nhiều bạn quen ở Việt Nam." },
      { type: "h2", text: "Tư duy phản biện" },
      { type: "p", text: "Trong học tập, sinh viên được khuyến khích đặt câu hỏi, trình bày quan điểm cá nhân và bảo vệ lập luận của mình. Điều này có thể hơi lạ với những bạn quen học theo hướng ghi nhớ hoặc làm theo mẫu." },
      { type: "h2", text: "Giao tiếp và ranh giới cá nhân" },
      { type: "p", text: "Người Pháp thường tôn trọng sự riêng tư và ranh giới cá nhân. Họ có thể lịch sự nhưng không quá thân mật ngay từ đầu. Điều này không có nghĩa là họ lạnh lùng, mà đơn giản là cách xây dựng mối quan hệ có thể khác với văn hóa Việt Nam." },
      { type: "p", text: "Ngoài ra, nhịp sống ở Pháp cũng có những đặc điểm riêng: giờ làm việc, giờ nghỉ, ngày lễ, cách đặt lịch hẹn, cách xử lý thủ tục hành chính. Nhiều việc cần đặt hẹn trước và không phải lúc nào cũng giải quyết nhanh." },
      { type: "quote", text: "Hiểu văn hóa Pháp không có nghĩa là bạn phải thay đổi hoàn toàn bản thân. Điều quan trọng là biết quan sát, thích nghi và giữ thái độ cởi mở." },
    ],
  },
  {
    slug: "vi-sao-nen-chuan-bi-ho-so-som",
    category: "Chọn ngành & trường",
    title: "Vì sao nên chuẩn bị hồ sơ du học Pháp sớm?",
    seoTitle: "Vì sao nên chuẩn bị hồ sơ du học Pháp sớm? (timeline 2026)",
    description:
      "Hồ sơ du học Pháp cần nhiều thời gian hơn bạn nghĩ: chọn ngành/trường, chuẩn bị giấy tờ, xây câu chuyện hồ sơ và cải thiện điểm yếu. Vì sao nên bắt đầu sớm.",
    readMinutes: 5,
    updated: "2026-07",
    cta: {
      text: "Bắt đầu càng sớm, lộ trình càng nhẹ. Làm diagnostic miễn phí để biết bạn nên ưu tiên bước nào trước.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Nhiều bạn chỉ bắt đầu chuẩn bị hồ sơ khi gần đến hạn nộp. Điều này rất rủi ro, vì hồ sơ du học Pháp cần nhiều thời gian hơn bạn nghĩ." },
      { type: "h2", text: "Thời gian chọn ngành và chọn trường" },
      { type: "p", text: "Không phải chương trình nào cũng phù hợp với hồ sơ của bạn. Bạn cần xem điều kiện đầu vào, ngôn ngữ giảng dạy, học phí, nội dung môn học, cơ hội thực tập và định hướng nghề nghiệp sau khi tốt nghiệp." },
      { type: "h2", text: "Thời gian chuẩn bị giấy tờ" },
      { type: "p", text: "Bảng điểm, bằng cấp, chứng chỉ ngoại ngữ, CV, thư động lực, thư giới thiệu và các tài liệu khác cần được chuẩn bị cẩn thận. Một số giấy tờ có thể cần dịch thuật hoặc bổ sung thông tin." },
      { type: "h2", text: "Thời gian xây câu chuyện hồ sơ" },
      { type: "p", text: "Vì sao bạn chọn ngành này? Vì sao học tiếp ở Pháp là bước hợp lý? Chương trình này liên quan gì đến nền tảng học tập và mục tiêu nghề nghiệp của bạn? Nếu trả lời những câu hỏi này quá vội, motivation letter rất dễ bị chung chung." },
      { type: "p", text: "Chuẩn bị sớm cũng giúp bạn có thời gian cải thiện điểm yếu. Nếu thiếu chứng chỉ ngoại ngữ, thiếu kinh nghiệm liên quan hoặc chưa rõ định hướng, bạn vẫn có thời gian để bổ sung trước khi nộp." },
      { type: "quote", text: "Một bộ hồ sơ tốt không được tạo ra trong vài ngày. Nó là kết quả của quá trình suy nghĩ, chỉnh sửa và chuẩn bị có chiến lược." },
    ],
  },
  {
    slug: "banh-mi-phap-baguette",
    category: "Cuộc sống ở Pháp",
    title: "Bánh mì Pháp: Vì sao baguette trở thành biểu tượng của nước Pháp?",
    seoTitle: "Baguette — biểu tượng bánh mì Pháp và văn hóa boulangerie",
    description:
      "Baguette không chỉ là món ăn mà là một phần nhịp sống hằng ngày của người Pháp. Khám phá văn hóa boulangerie qua góc nhìn sinh viên quốc tế.",
    readMinutes: 4,
    updated: "2026-07",
    cta: {
      text: "Du học Pháp là cả một hành trình khám phá. Muốn chuẩn bị hành trình đó bài bản? Tải checklist du học Pháp 2026.",
      label: "Tải checklist du học Pháp 2026",
      href: "/cam-nang",
    },
    blocks: [
      { type: "p", text: "Khi nhắc đến ẩm thực Pháp, nhiều người nghĩ ngay đến rượu vang, phô mai, bánh ngọt hay những bữa ăn cầu kỳ. Nhưng trong đời sống hằng ngày của người Pháp, một món ăn rất đơn giản lại xuất hiện gần như ở khắp mọi nơi: bánh mì baguette." },
      { type: "p", text: "Baguette là loại bánh mì dài, vỏ ngoài giòn, ruột bên trong mềm và nhẹ. Ở Pháp, bạn có thể dễ dàng bắt gặp hình ảnh người dân ghé vào boulangerie — tiệm bánh mì — để mua một chiếc baguette mang về cho bữa tối. Đối với nhiều gia đình Pháp, baguette không chỉ là đồ ăn kèm, mà là một phần quen thuộc của nhịp sống hằng ngày." },
      { type: "p", text: "Điều thú vị là baguette có thể xuất hiện trong rất nhiều hoàn cảnh. Buổi sáng, người ta có thể ăn bánh mì với bơ và mứt. Trong bữa trưa hoặc bữa tối, baguette được dùng cùng phô mai, súp, salad hoặc các món chính. Với sinh viên, một chiếc sandwich baguette đơn giản cũng có thể trở thành bữa ăn nhanh, tiện và không quá đắt." },
      { type: "quote", text: "Người Pháp coi trọng chất lượng của những điều nhỏ bé trong đời sống. Một chiếc bánh mì ngon không cần quá phức tạp, nhưng cần có độ giòn, mùi thơm và sự tươi mới." },
      { type: "p", text: "Với sinh viên quốc tế, khám phá văn hóa baguette là một cách rất dễ để bắt đầu hiểu nước Pháp. Bạn không cần vào nhà hàng sang trọng mới cảm nhận được văn hóa Pháp. Đôi khi, chỉ cần bước vào một boulangerie nhỏ, gọi một chiếc baguette hoặc pain au chocolat, bạn đã bắt đầu chạm vào một phần rất đời thường của nước Pháp." },
    ],
  },
  {
    slug: "van-hoa-ca-phe-o-phap",
    category: "Cuộc sống ở Pháp",
    title: "Văn hóa cà phê ở Pháp: Không chỉ là uống cà phê",
    seoTitle: "Văn hóa cà phê Pháp: quán café và nhịp sống sinh viên",
    description:
      "Ở Pháp, quán cà phê là không gian để gặp gỡ, làm việc và quan sát cuộc sống. Văn hóa café qua góc nhìn của một sinh viên du học.",
    readMinutes: 4,
    updated: "2026-07",
    cta: {
      text: "Sẵn sàng cho hành trình du học Pháp của riêng mình? Bắt đầu bằng bài kiểm tra hồ sơ 3 phút.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Ở Pháp, quán cà phê không chỉ là nơi để uống một tách espresso. Đó còn là không gian để gặp gỡ, quan sát cuộc sống, đọc sách, làm việc hoặc đơn giản là ngồi một mình giữa thành phố." },
      { type: "p", text: "Nếu đến Paris, Lyon, Bordeaux hay bất kỳ thành phố nào của Pháp, bạn sẽ dễ dàng nhìn thấy những chiếc bàn nhỏ đặt sát ngoài vỉa hè. Người Pháp có thể ngồi ở đó rất lâu với một tách cà phê, trò chuyện với bạn bè hoặc nhìn dòng người qua lại. Văn hóa này tạo nên một nhịp sống rất đặc trưng: chậm hơn, quan sát nhiều hơn và có phần rất “Pháp”." },
      { type: "p", text: "Đối với sinh viên quốc tế, quán cà phê có thể trở thành một phần của đời sống du học. Đó là nơi bạn hẹn bạn học để làm bài nhóm, nơi bạn ngồi đọc tài liệu, nơi bạn viết email cho trường hoặc đơn giản là nghỉ một chút sau giờ học." },
      { type: "quote", text: "Người Pháp thường không vội vàng gọi một ly cà phê lớn mang đi. Họ thích ngồi lại, dù chỉ trong vài phút, để tận hưởng không gian. Không phải mọi thứ đều cần diễn ra thật nhanh." },
      { type: "p", text: "Khi du học Pháp, bạn sẽ dần hiểu rằng văn hóa không chỉ nằm trong bảo tàng hay sách vở. Văn hóa nằm trong những điều rất nhỏ: cách người ta gọi cà phê, cách ngồi ở quán, cách trò chuyện, cách dành thời gian cho bản thân. Và đôi khi, một buổi chiều ngồi trong quán cà phê nhỏ cũng có thể trở thành một trong những kỷ niệm đáng nhớ nhất của hành trình du học." },
    ],
  },
  {
    slug: "cho-o-phap-doi-song-dia-phuong",
    category: "Cuộc sống ở Pháp",
    title: "Chợ ở Pháp: Nơi sinh viên có thể hiểu hơn về đời sống địa phương",
    seoTitle: "Đi chợ ở Pháp: trải nghiệm đời sống địa phương cho sinh viên",
    description:
      "Chợ địa phương ở Pháp là nơi luyện tiếng Pháp thật, tiết kiệm chi phí và hiểu nhịp sống người dân. Kinh nghiệm đi chợ cho sinh viên mới sang.",
    readMinutes: 4,
    updated: "2026-07",
    cta: {
      text: "Muốn tự tin hơn trong đời sống hằng ngày tại Pháp? Xem lộ trình tiếng Pháp cho du học và test trình độ miễn phí.",
      label: "Test trình độ tiếng Pháp",
      href: "/tieng-phap",
    },
    blocks: [
      { type: "p", text: "Một trong những trải nghiệm thú vị khi sống ở Pháp là đi chợ địa phương. Không giống siêu thị, chợ ở Pháp thường mang đến cảm giác gần gũi, sống động và rất đời thường." },
      { type: "p", text: "Tại các khu chợ, bạn có thể tìm thấy rau củ, trái cây, phô mai, bánh mì, hoa tươi, hải sản, thịt nguội và nhiều sản phẩm địa phương. Người bán thường trò chuyện với khách, giới thiệu sản phẩm và đôi khi gợi ý cách nấu ăn. Với sinh viên quốc tế, đây là một cách rất tốt để luyện tiếng Pháp trong đời sống thật." },
      { type: "p", text: "Đi chợ ở Pháp không chỉ là mua đồ ăn. Đó còn là cách quan sát nhịp sống của người dân địa phương. Bạn sẽ thấy người Pháp chọn thực phẩm khá kỹ, quan tâm đến mùa vụ, nguồn gốc và chất lượng." },
      { type: "p", text: "Với sinh viên, đi chợ cũng có thể giúp tiết kiệm chi phí nếu biết chọn đúng thời điểm và sản phẩm. Một số khu chợ có giá hợp lý hơn siêu thị, đặc biệt khi mua rau củ hoặc trái cây vào cuối buổi." },
      { type: "quote", text: "Chỉ cần vài lần thử, bạn sẽ tự tin hơn. Những câu đơn giản như “Bonjour”, “Je voudrais…”, “C’est combien ?” đã đủ để bắt đầu." },
      { type: "p", text: "Du học Pháp không chỉ là trải nghiệm trong trường học. Đó còn là những buổi sáng đi chợ, những cuộc trò chuyện nhỏ với người bán hàng và cảm giác mình đang dần hòa nhập với cuộc sống mới." },
    ],
  },
  {
    slug: "pho-mai-phap",
    category: "Cuộc sống ở Pháp",
    title: "Phô mai Pháp: Một thế giới hương vị rất riêng",
    seoTitle: "Phô mai Pháp: hướng dẫn cho sinh viên mới sang",
    description:
      "Từ brie, camembert đến comté — phô mai Pháp là một thế giới hương vị. Cách sinh viên quốc tế bắt đầu khám phá văn hóa Pháp qua món ăn đời thường này.",
    readMinutes: 4,
    updated: "2026-07",
    cta: {
      text: "Chuẩn bị cho hành trình khám phá nước Pháp của bạn — bài bản, có lộ trình. Bắt đầu bằng bài kiểm tra hồ sơ miễn phí.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Pháp nổi tiếng với phô mai, và đối với nhiều sinh viên quốc tế, đây là một phần văn hóa vừa hấp dẫn vừa hơi “khó hiểu” lúc ban đầu." },
      { type: "p", text: "Ở Pháp, phô mai không chỉ là một món ăn phụ. Nó có thể xuất hiện trong bữa sáng, bữa trưa, bữa tối, trong sandwich, salad, món nóng hoặc được dùng riêng sau bữa ăn. Mỗi vùng của Pháp lại có những loại phô mai đặc trưng, với hương vị, mùi thơm và cách thưởng thức khác nhau." },
      { type: "p", text: "Có loại phô mai mềm và béo, có loại mùi rất mạnh, có loại ăn cùng bánh mì rất ngon, có loại dùng để nấu chảy trong các món ăn mùa đông. Với người mới sang Pháp, việc đứng trước quầy phô mai trong siêu thị có thể khá bối rối vì có quá nhiều lựa chọn." },
      { type: "quote", text: "Bạn có thể bắt đầu từ những loại dễ ăn hơn như brie, camembert, emmental hoặc comté. Mỗi lần thử một loại phô mai mới cũng giống như khám phá thêm một phần nhỏ của văn hóa Pháp." },
      { type: "p", text: "Phô mai còn gắn liền với cách người Pháp ăn uống: chậm rãi, chia sẻ và chú ý đến hương vị. Một bữa ăn đơn giản với bánh mì, phô mai, salad và trái cây cũng có thể rất “Pháp” mà không cần quá cầu kỳ. Đối với sinh viên quốc tế, khám phá phô mai Pháp là cách bước vào một nền văn hóa qua những trải nghiệm rất đời thường, rất gần gũi và đôi khi rất đáng nhớ." },
    ],
  },
  {
    slug: "nhung-dieu-nho-khien-nuoc-phap-dac-biet",
    category: "Cuộc sống ở Pháp",
    title: "Những điều nhỏ khiến nước Pháp trở nên đặc biệt trong mắt sinh viên quốc tế",
    seoTitle: "Những điều nhỏ khiến du học Pháp trở nên đáng nhớ",
    description:
      "Không chỉ là công trình nổi tiếng hay nền giáo dục lâu đời — điều sinh viên nhớ nhất về Pháp lại là những khoảnh khắc nhỏ trong đời sống hằng ngày.",
    readMinutes: 4,
    updated: "2026-07",
    cta: {
      text: "Bắt đầu hành trình du học Pháp của bạn với một lộ trình rõ ràng. Làm diagnostic miễn phí để biết bước tiếp theo.",
      label: "Kiểm tra hồ sơ miễn phí",
      href: "/kiem-tra-ho-so",
    },
    blocks: [
      { type: "p", text: "Nước Pháp không chỉ đặc biệt vì các công trình nổi tiếng, bảo tàng lớn hay nền giáo dục lâu đời. Với nhiều sinh viên quốc tế, điều làm họ nhớ nhất lại là những khoảnh khắc rất nhỏ trong đời sống hằng ngày." },
      { type: "p", text: "Đó có thể là lần đầu bước vào một tiệm bánh và ngửi thấy mùi bánh mì mới nướng. Là buổi sáng đi học ngang qua những con phố cổ. Là cảm giác ngồi trong thư viện trường vào mùa đông. Là lần đầu tự gọi một ly cà phê bằng tiếng Pháp. Hoặc là buổi chiều đi chợ, mua vài món đơn giản rồi về nhà tự nấu ăn." },
      { type: "p", text: "Ở Pháp, đời sống có một nhịp riêng. Nhiều cửa hàng đóng cửa sớm hơn bạn tưởng. Một số thủ tục hành chính cần kiên nhẫn. Người Pháp có thể rất coi trọng giờ nghỉ, ngày lễ và sự cân bằng giữa công việc và cuộc sống. Ban đầu, những điều này có thể khiến sinh viên cảm thấy bất tiện. Nhưng dần dần, bạn sẽ hiểu rằng đó cũng là một phần văn hóa." },
      { type: "p", text: "Du học Pháp là cơ hội để học cách sống chậm hơn một chút, quan sát nhiều hơn một chút và tự lập hơn rất nhiều. Bạn sẽ học được cách quản lý thời gian, cách tự xử lý vấn đề, cách giao tiếp trong môi trường đa văn hóa và cách thích nghi với một hệ thống khác Việt Nam." },
      { type: "quote", text: "Điều đẹp nhất của du học không phải lúc nào cũng nằm ở những thành tích lớn. Đôi khi, nó nằm ở việc bạn nhận ra mình đã trưởng thành hơn qua từng việc nhỏ." },
      { type: "p", text: "Nước Pháp có thể không hoàn hảo như trong phim. Nhưng chính sự pha trộn giữa cái đẹp, cái khó, cái lạ và cái thật lại làm cho hành trình du học ở đây trở nên đáng nhớ." },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
