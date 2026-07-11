import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button, Section } from "@/components/ui";
import { iconMap } from "@/components/RoadmapIcons";
import type { RoadmapIconSlug } from "@/components/RoadmapIcons";
import { GallerySlider } from "@/components/gallery-slider";
import type { GalleryImage } from "@/components/gallery-slider";
import { SessionPurchase } from "@/components/session-purchase";
import { applyPhapProcess, mentoringProcess, eliteRoadmap, standardFoundationCards, eliteComparison } from "@/lib/services";
import type { AddOn, MainPackage, PitchData, ProcessStep } from "@/lib/services";

const applyPhapGallery: GalleryImage[] = [
  { src: "/gallery/apply-phap/strasbourg-petite-france.jpg", alt: "Nhóm bạn bên kênh đào Petite France, Strasbourg" },
  { src: "/gallery/apply-phap/paris-cafe-de-flore.jpg", alt: "Cà phê tại Café de Flore, nhìn ra tháp Eiffel, Paris" },
  { src: "/gallery/apply-phap/seine-picnic-notre-dame.jpg", alt: "Picnic bên bờ sông Seine lúc hoàng hôn, phía sau là Nhà thờ Đức Bà Paris" },
  { src: "/gallery/apply-phap/sorbonne-universite.jpg", alt: "Sinh viên trước Sorbonne Université, Paris" },
  { src: "/gallery/apply-phap/montmartre-maison-rose.jpg", alt: "Dạo phố Montmartre qua La Maison Rose, phía sau là Sacré-Cœur" },
];

const hocBongGallery: GalleryImage[] = [
  { src: "/gallery/hoc-bong/lyon-vieux-lyon.jpg", alt: "Nhóm bạn dạo phố cổ Vieux Lyon" },
  { src: "/gallery/hoc-bong/bordeaux-place-bourse.jpg", alt: "Chụp ảnh tại Place de la Bourse, Bordeaux" },
  { src: "/gallery/hoc-bong/versailles-garden.jpg", alt: "Tham quan vườn Cung điện Versailles" },
  { src: "/gallery/hoc-bong/grande-ecole-campus.jpg", alt: "Sinh viên trước khuôn viên một grande école tại Pháp" },
  { src: "/gallery/hoc-bong/loire-chateau.jpg", alt: "Nhóm bạn trước một lâu đài vùng Loire" },
];

const applyPhapTestimonials: { quote: string; name: string }[] = [
  {
    quote:
      "Điều mình thấy khác biệt nhất là được làm việc với mentor và chuyên gia đang ở Pháp, nên mọi lời khuyên rất thực tế. Không chỉ là sửa hồ sơ cho đẹp, mentor giúp mình hiểu cách các trường ở Pháp nhìn một hồ sơ, cách trình bày định hướng ngành và cách giải thích lựa chọn của mình thuyết phục hơn.",
    name: "Minh Anh",
  },
  {
    quote:
      "Mình yên tâm hơn vì hồ sơ được sửa không giới hạn trong suốt quá trình apply. Mỗi lần mình đổi trường, đổi chương trình hoặc cần chỉnh motivation letter, mentor đều xem lại và góp ý rất kỹ. Cảm giác không bị bỏ lại một mình sau vài buổi tư vấn.",
    name: "Hoàng Nam",
  },
  {
    quote:
      "Training Portfolio về AI/Data là phần mình thích nhất. Trước đó mình chỉ có CV và điểm số, nhưng chưa có gì thể hiện rõ năng lực cá nhân. Sau training, mình biết cách chọn project phù hợp với ngành, trình bày portfolio và biến nó thành điểm mạnh trong hồ sơ.",
    name: "Bảo Ngọc",
  },
  {
    quote:
      "Các buổi giao lưu tiếng Pháp và văn hoá Pháp giúp mình tự tin hơn rất nhiều. Mình không chỉ học vài câu trả lời phỏng vấn, mà hiểu hơn về cách giao tiếp, cách nói về kế hoạch học tập và cuộc sống sinh viên ở Pháp.",
    name: "Thanh Mai",
  },
  {
    quote:
      "Trước khi tham gia chương trình, mình chỉ nghĩ đến học phí và hồ sơ nhập học. Nhưng mentor còn hướng dẫn cả cách tối ưu chi phí ăn ở, xin hỗ trợ nhà ở và chuẩn bị tài chính khi sang Pháp. Những kinh nghiệm thực tế này giúp mình thấy kế hoạch du học rõ ràng và bớt áp lực hơn.",
    name: "Quang Huy",
  },
  {
    quote:
      "Mình thích việc chương trình không làm hồ sơ theo mẫu sẵn. Mentor giúp mình xây dựng câu chuyện riêng, từ ngành học, portfolio đến kế hoạch sau khi tốt nghiệp. Nhờ vậy hồ sơ của mình có logic hơn và không bị chung chung.",
    name: "Linh Chi",
  },
];

const eliteTestimonials: { quote: string; name: string }[] = [
  {
    quote:
      "Elite giúp mình có chiến lược học bổng rõ ràng ngay từ đầu, thay vì nộp đại trà rồi chờ may mắn. Mentor giúp mình chọn đúng học bổng phù hợp với profile và xây câu chuyện hồ sơ nhất quán.",
    name: "Minh Anh",
  },
  {
    quote:
      "Phần mình thấy giá trị nhất là được chuyên gia khách mời đọc và góp ý thẳng hồ sơ trước khi nộp. Nhờ vậy mình phát hiện ra nhiều điểm chưa thuyết phục mà tự mình không nhận ra.",
    name: "Hoàng Nam",
  },
  {
    quote:
      "Mock interview theo đúng học bổng mình nhắm tới giúp mình tự tin hẳn. Không phải trả lời câu hỏi chung chung mà là luyện đúng theo hồ sơ và mục tiêu của mình.",
    name: "Bảo Ngọc",
  },
];

/* Small check icon used inside the package cards. */
function CheckMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Homepage: one of the two main package cards. */
export function PackageCard({ pkg }: { pkg: MainPackage }) {
  const standardGroups = [
    {
      title: "Hồ sơ & định hướng",
      items: [
        "Mentor chuyên ngành có trải nghiệm thực tế tại Pháp",
        "Training Portfolio cho khối kỹ thuật và finance",
        "Sửa CV & motivation letter không giới hạn",
        "Xây bộ hồ sơ ứng tuyển cho trường nhóm 2",
      ],
    },
    {
      title: "Campus France & sau admission",
      items: [
        "Hỗ trợ hồ sơ Campus France",
        "Hướng dẫn visa, nhà ở, SIM, ngân hàng, titre transport",
        "Hướng dẫn xin CAF/CROUS và tối ưu chi phí sinh hoạt",
        "1 buổi Q&A hành chính, chi phí và cuộc sống",
      ],
    },
  ];
  const eliteStandardSummary = [
    "Mentor chuyên ngành, portfolio, CV & motivation letter",
    "Campus France, visa, nhà ở, SIM, ngân hàng, titre transport",
    "Hướng dẫn CAF/CROUS và tối ưu chi phí sinh hoạt",
  ];
  const eliteUpgrade = [
    "Xây bộ hồ sơ cho trường nhóm 1 & 2",
    "Chiến lược học bổng cá nhân hoá",
    "Định vị câu chuyện học tập, nghề nghiệp và portfolio",
    "Ưu tiên lấy lịch phỏng vấn Campus France sớm",
    "Unlimited Q&A hành chính, chi phí và cuộc sống",
    "Hỗ trợ 30 ngày đầu tại Pháp",
    "Feedback chuyên sâu từ chuyên gia/mentor khách mời",
  ];

  const description = pkg.featured
    ? "Dành cho học viên muốn apply học bổng, grande école, master cạnh tranh hoặc các chương trình top tại Pháp."
    : "Dành cho học viên muốn du học Pháp trường công, cần định hướng ngành/trường, chuẩn bị hồ sơ và luyện Campus France bài bản.";
  const cost = pkg.featured
    ? {
        label: "Mục tiêu sau học bổng",
        value: "2.000–7.000€/năm",
        micro: "Phụ thuộc năng lực hồ sơ, học bổng từng năm, thành phố, CAF/CROUS và mức chi tiêu cá nhân.",
      }
    : {
        label: "Chi phí du học dự kiến",
        value: "8.000–14.000€/năm",
        micro: "Tuỳ thành phố, học phí, nhà ở, CAF/CROUS và mức chi tiêu cá nhân.",
      };

  const toNumber = (s: string) => parseInt(s.replace(/\D/g, ""), 10) || 0;
  const formatVnd = (n: number) => n.toLocaleString("de-DE") + " VNĐ";
  const oneTimeOriginal = toNumber(pkg.pricePre) * 4 + toNumber(pkg.pricePost);
  const oneTimeDiscounted = Math.round(oneTimeOriginal * 0.9);

  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-[24px] border bg-white transition-shadow ${
        pkg.featured
          ? "border-gold-500/70 shadow-[0_24px_70px_rgba(201,154,66,.18)] ring-1 ring-gold-500/40"
          : "border-blue-100 shadow-card hover:shadow-card-hover"
      }`}
    >
      <div className="border-b border-gold-500/30 bg-[#FBF7EF] px-6 py-3 text-center">
        <p className="text-[13px] font-semibold text-navy-800">Đăng ký trọn lộ trình 24 tháng · Nhận ưu đãi 10% học phí</p>
        <p className="mt-0.5 font-display text-base font-bold text-[#8A6D2F]">Tiết kiệm {formatVnd(oneTimeOriginal - oneTimeDiscounted)}</p>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        {/* Cost stamp — top-right corner */}
        <div
          className={`absolute right-4 top-[46px] z-20 w-[150px] -rotate-3 rounded-xl border-2 border-dashed px-3 py-2 text-center shadow-sm ${
            pkg.featured ? "border-gold-500/60 bg-[#FFF8E8]" : "border-blue-300 bg-blue-50"
          }`}
        >
          <p className={`text-[9px] font-bold uppercase leading-tight tracking-[0.06em] ${pkg.featured ? "text-[#8A6D2F]" : "text-blue-700"}`}>{cost.label}</p>
          <p className="mt-0.5 font-display text-[16px] font-bold leading-5 text-navy-800">{cost.value}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pr-36">
          <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${pkg.featured ? "bg-[#FFF2CF] text-[#8A6D2F]" : "bg-blue-50 text-blue-600"}`}>
            {pkg.badge}
          </span>
        </div>

        <h3 className="mt-4 pr-36 font-display text-[26px] font-semibold leading-8 text-navy-800">{pkg.title}</h3>
        <p className="mt-1.5 pr-36 text-[15px] font-medium text-blue-600">{pkg.subtitle}</p>
        <p className="mt-3 text-[14px] leading-6 text-slate-600">{description}</p>
        <p className="mt-2 text-[11px] leading-4 text-slate-400">{cost.micro}</p>

        {/* Benefits */}
        {pkg.featured ? (
          <div className="mt-5">
            <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-navy-800">Đã bao gồm Standard</p>
                <span className="shrink-0 rounded-full bg-navy-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Nền tảng</span>
              </div>
              <ul className="mt-3 space-y-2">
                {eliteStandardSummary.map((item) => (
                  <li key={item} className="flex gap-2 text-[13.5px] leading-6 text-slate-700">
                    <CheckMark className="text-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-xl border border-gold-500/45 bg-[#FFFCF5] p-4 shadow-[0_14px_36px_rgba(201,154,66,.12)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">Nâng cấp Elite</p>
                <span className="shrink-0 rounded-full bg-gold-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-900">Mới</span>
              </div>
              <ul className="mt-3 space-y-2">
                {eliteUpgrade.map((item) => (
                  <li key={item} className="flex gap-2 text-[13.5px] leading-6 text-navy-800">
                    <CheckMark className="text-gold-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-navy-800">Bao gồm</p>
            <div className="mt-3 space-y-4">
              {standardGroups.map((group) => (
                <div key={group.title}>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{group.title}</p>
                  <ul className="mt-2 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2 text-[13.5px] leading-6 text-slate-700">
                        <CheckMark className="text-blue-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex-1" />

        {/* Pricing */}
        <div className={`rounded-xl border p-4 ${pkg.featured ? "border-gold-500/40 bg-[#FFF8E8]" : "border-paper-200 bg-paper-50"}`}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm text-slate-600">Học phí</span>
            <span className="font-display text-lg font-bold text-navy-800">{pkg.pricePre}</span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <span className="text-sm text-slate-600">Administrative fee</span>
            <span className="font-semibold text-navy-800">{pkg.pricePost}</span>
          </div>
          <p className="mt-2 text-[11px] leading-4 text-slate-400">
            Administrative fee chỉ thanh toán sau khi học viên được nhận admission.
          </p>
        </div>

        <p className="mt-3 text-center text-[11px] leading-4 text-slate-500">
          <span className="font-bold uppercase tracking-[0.1em] text-navy-800">Chương trình 24 tháng</span> · 4 học kỳ đồng hành từ định hướng hồ sơ đến sau admission
        </p>
        <p className="mt-2 text-center text-[10.5px] leading-4 text-slate-400">
          Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
        </p>

        <Button href={pkg.href} variant={pkg.featured ? "primary" : "secondary"} className="mt-4 w-full">
          {pkg.cta}
        </Button>
      </div>
    </article>
  );
}

/* Full detail add-on card: badge, pitch, includes, best-for and a working booking button. */
export function AddOnSessionCard({ addon }: { addon: AddOn }) {
  const upgradeLabel = addon.name.toLowerCase().includes("premium") ? "Premium" : addon.name.toLowerCase().includes("plus") ? "Plus" : "Mới";

  return (
    <article
      id={addon.slug}
      className={`relative flex h-full min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-[20px] border bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover md:p-7 ${
        addon.featured ? "border-blue-300 ring-1 ring-blue-100 hover:border-blue-400" : "border-paper-200 hover:border-blue-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${addon.featured ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}>
          {addon.badge}
        </span>
        {addon.costStamp && (
          <div className="max-w-[150px] shrink-0 -rotate-2 rounded-xl border-2 border-dashed border-blue-400 bg-blue-50 px-2.5 py-1.5 text-center shadow-sm">
            <p className="text-[10px] font-bold leading-4 text-blue-700">{addon.costStamp}</p>
          </div>
        )}
      </div>
      <h3 className="mt-4 break-words font-display text-xl font-semibold leading-7 text-navy-800">{addon.name}</h3>
      <p className="mt-1.5 font-display text-2xl font-bold text-navy-800">{addon.price}</p>
      <p className="mt-3 break-words text-sm leading-6 text-slate-600">{addon.description}</p>
      {addon.advisor && (
        <p className="mt-3 rounded-xl bg-blue-50 p-3 text-[13px] leading-6 text-slate-600">
          <strong className="text-navy-800">Người phụ trách:</strong> {addon.advisor}
        </p>
      )}

      <div className="mt-5 flex-1 border-t border-paper-200 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Bao gồm</p>
        <ul className="mt-2.5 space-y-2">
          {addon.items.map((item) => {
            const isNew = addon.newItems?.includes(item);
            return (
              <li
                key={item}
                className={`flex gap-2 rounded-lg text-[13.5px] leading-6 ${
                  isNew ? "-mx-2 bg-[#FFF8E8] px-2 py-1.5 font-medium text-[#8A6D2F]" : "text-slate-600"
                }`}
              >
                <svg className={`mt-1 h-3.5 w-3.5 shrink-0 ${isNew ? "text-gold-500" : "text-blue-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>
                  {item}
                  {isNew && <span className="ml-1.5 rounded-full bg-gold-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-navy-900">{upgradeLabel}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-auto flex flex-col gap-4 pt-5">
        <div className="min-h-[132px] rounded-xl bg-paper-50 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">Phù hợp với</p>
          <p className="mt-1 text-[13px] leading-6 text-slate-600">{addon.bestFor}</p>
        </div>

        {addon.note ? (
          <p className="min-h-[48px] text-xs italic leading-5 text-slate-400">{addon.note}</p>
        ) : (
          <div className="hidden min-h-[48px] lg:block" aria-hidden="true" />
        )}

        <SessionPurchase
          name={addon.name}
          price={addon.price}
          duration={addon.duration ?? ""}
          label={addon.cta}
          featured={addon.featured}
          className={`h-12 w-full rounded-xl px-5 text-[15px] font-semibold transition-colors ${
            addon.featured ? "bg-blue-600 text-white shadow-cta hover:bg-blue-500" : "border-[1.5px] border-navy-800 bg-white text-navy-800 hover:bg-blue-50"
          }`}
          preliminary
          requirePayment
        />
      </div>
    </article>
  );
}

/* Pitch page: pill row of trust points. */
export function TrustBar({ points, onDark = false }: { points: string[]; onDark?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {points.map((p) => (
        <span
          key={p}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium ${
            onDark ? "bg-white/10 text-white" : "border border-paper-200 bg-paper-50 text-navy-800"
          }`}
        >
          <span className={onDark ? "text-gold-500" : "text-gold-500"}>◆</span>
          {p}
        </span>
      ))}
    </div>
  );
}

/* Pitch page: dark hero. */
export function PitchHero({ data }: { data: PitchData }) {
  if (data.slug === "apply-phap") {
    return <ApplyPhapHero data={data} />;
  }

  if (data.slug === "hoc-bong") {
    return <EliteHero data={data} />;
  }

  return (
    <section className="bg-gradient-to-br from-navy-900 via-[#102A52] to-[#1F4E8C] py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-4 md:px-6 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold-500">{data.eyebrow}</p>
          <h1 className="font-display text-[32px] font-semibold leading-tight text-white md:text-[48px] md:leading-[1.12]">
            {data.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-8 text-white/80">{data.heroSubtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/dat-lich" variant="onDark">{data.heroCta}</Button>
            <Button href="#lo-trinh" variant="secondary">Xem lộ trình</Button>
          </div>
          <div className="mt-8">
            <TrustBar points={data.trustPoints} onDark />
          </div>
        </div>
        <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 shadow-card backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-500">Mục tiêu của gói</p>
          <div className="mt-4 space-y-3">
            {["Chọn đúng ngành & chương trình", "Xây hồ sơ có câu chuyện", "Chuẩn bị Campus France & sau admission"].map((item) => (
              <div key={item} className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-white p-4 text-navy-800">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-blue-600">Học phí</p>
            <div className="mt-3 space-y-2.5">
              <div className="flex items-start justify-between gap-4 rounded-xl bg-blue-50 px-3 py-2.5">
                <span className="text-sm text-slate-600">Theo học kỳ</span>
                <span className="text-right text-sm font-bold text-navy-800">{data.pricing.pre}</span>
              </div>
              <div className="flex items-start justify-between gap-4 rounded-xl bg-paper-50 px-3 py-2.5">
                <span className="text-sm text-slate-600">Sau khi có kết quả</span>
                <span className="text-right text-sm font-bold text-navy-800">{data.pricing.post}</span>
              </div>
              {data.pricing.award && (
                <div className="rounded-xl border border-gold-500/30 bg-[#FFF8E8] px-3 py-2.5 text-sm font-semibold leading-6 text-navy-800">
                  {data.pricing.award}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ApplyPhapHero({ data }: { data: PitchData }) {
  const headlineParts = data.heroHeadline.split("lộ trình đủ rõ");
  const trustPoints = [
    "Mentor & chuyên gia tại Pháp",
    "Sửa hồ sơ không giới hạn trong 24 tháng",
    "Training Portfolio độc quyền về AI / Data / IT / Finance",
    "Giao lưu tiếng Pháp & văn hoá Pháp định kì",
    "Tối ưu chi phí ăn ở với kinh nghiệm thực tế tại Pháp",
  ];
  const programGoals = [
    "Trang bị các kỹ năng cần thiết từ ngôn ngữ, văn hoá Pháp đến kiến thức nhập môn ngành — học viên không chỉ nộp hồ sơ, mà thật sự hiểu mình đang chọn gì.",
    "Phát triển project/portfolio phù hợp với ngành, thể hiện tư duy cá nhân và tạo lợi thế khi ứng tuyển các chương trình tại Pháp.",
    "Biến quá trình học tập, kinh nghiệm và định hướng cá nhân thành một bộ hồ sơ logic, thuyết phục và nổi bật.",
  ];

  return (
    <section
      className="relative overflow-hidden bg-navy-900 bg-cover bg-center py-14 text-white md:py-20"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(7,25,55,.98) 0%, rgba(7,25,55,.94) 40%, rgba(7,25,55,.62) 68%, rgba(7,25,55,.16) 100%), url('/apply-phap-hero-paris.png')" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,211,130,.14),transparent_30%),radial-gradient(circle_at_82%_22%,rgba(73,130,255,.2),transparent_28%)]" />
      <div className="relative mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div>
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-500">
              {data.eyebrow}
              <span className="h-px w-8 bg-gold-500/70" />
            </p>
            <h1 className="max-w-xl font-display text-[36px] font-semibold leading-[1.15] text-white md:text-[52px]">
              {headlineParts[0]}
              <span className="text-gold-500">lộ trình đủ rõ</span>
              {headlineParts[1]}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-8 text-white/80">{data.heroSubtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <SessionPurchase
                name={data.pageTitle}
                price={data.pricing.pre}
                duration="Học kỳ đầu tiên"
                label={`${data.heroCta} →`}
                preliminary
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-gold-500 px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-gold-500/90"
              />
              <Button href="#lo-trinh" variant="secondary" className="border-white/50 bg-white/5 text-white hover:bg-white/10">
                Xem lộ trình 24 tháng <span className="ml-2">→</span>
              </Button>
            </div>
            <div className="mt-10 flex flex-col gap-3.5 border-t border-white/15 pt-7">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-3 text-[15px] leading-6 text-white/90">
                  <span className="text-gold-500">✓</span>
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-full flex-col justify-center rounded-[28px] bg-white p-7 text-navy-800 shadow-[0_24px_60px_rgba(7,25,55,.35)] md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600">Chương trình 24 tháng</p>
            <p className="mt-1.5 text-sm leading-6 text-slate-500">4 học kỳ đồng hành từ định hướng hồ sơ đến sau admission</p>

            <div className="mt-6 border-t border-paper-200 pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-gold-500">Mục tiêu chương trình</p>
              <ul className="mt-4 space-y-3">
                {programGoals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5 text-[13.5px] leading-6 text-slate-600">
                    <span className="mt-0.5 text-gold-500">✓</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-paper-200 pt-6">
              <div className="flex items-baseline justify-between gap-4 py-1.5">
                <span className="text-sm text-slate-600">Học phí</span>
                <span className="text-base font-bold text-navy-800">{data.pricing.pre}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-paper-200 py-1.5 pt-3">
                <span className="text-sm text-slate-600">Administrative fee</span>
                <span className="text-base font-bold text-navy-800">{data.pricing.post}</span>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-400">{data.pricing.note}</p>
              <p className="mt-2 text-[10.5px] leading-4 text-slate-400">
                Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
              </p>
            </div>

            {data.pricing.award && (
              <div className="mt-5 flex gap-3 rounded-2xl border border-[#E9C981] bg-[#FFF8E8] px-4 py-3.5 text-sm font-semibold leading-6 text-navy-800">
                <span className="text-lg text-gold-500">✦</span>
                <span>{data.pricing.award}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function EliteHero({ data }: { data: PitchData }) {
  const headlineParts = data.heroHeadline.split("chiến lược đủ mạnh");
  const standardItems = [
    "Mentor & chuyên gia tại Pháp",
    "Sửa hồ sơ không giới hạn 24 tháng",
    "Training Portfolio AI / Data / IT / Finance",
    "Giao lưu tiếng Pháp & văn hoá Pháp",
    "Tối ưu chi phí ăn ở tại Pháp",
  ];
  const eliteItems = [
    "Chiến lược học bổng cá nhân hóa",
    "Hồ sơ cho grande école & trường top",
    "Candidate positioning",
    "Feedback từ chuyên gia khách mời",
    "Mock interview cấp độ khó",
  ];

  return (
    <section className="relative overflow-hidden bg-navy-900 py-14 text-white md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,211,130,.2),transparent_32%),radial-gradient(circle_at_85%_25%,rgba(255,211,130,.12),transparent_30%)]" />
      <div className="relative mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div>
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-500">
              {data.eyebrow}
              <span className="h-px w-8 bg-gold-500/70" />
            </p>
            <h1 className="max-w-xl font-display text-[36px] font-semibold leading-[1.15] text-white md:text-[52px]">
              {headlineParts[0]}
              <span className="text-gold-500">chiến lược đủ mạnh</span>
              {headlineParts[1]}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-8 text-white/80">{data.heroSubtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <SessionPurchase
                name={data.pageTitle}
                price={data.pricing.pre}
                duration="Học kỳ đầu tiên"
                label={`${data.heroCta} →`}
                preliminary
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-gold-500 px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-gold-500/90"
              />
              <Button href="#lo-trinh" variant="secondary" className="border-gold-500/50 bg-white/5 text-white hover:bg-white/10">
                Xem lộ trình Elite <span className="ml-2">→</span>
              </Button>
            </div>
            <div className="mt-10 flex flex-col gap-3.5 border-t border-gold-500/20 pt-7">
              {data.trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-3 text-[15px] leading-6 text-white/90">
                  <span className="text-gold-500">✦</span>
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-full flex-col justify-center rounded-[28px] border border-gold-500/50 bg-white p-6 text-navy-800 shadow-[0_24px_60px_rgba(201,154,66,.28)] md:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-500">Elite Program</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">Chương trình 24 tháng · 4 học kỳ</p>

            <div className="mt-5 border-t border-[#F0DFC4] pt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-navy-800">Nền tảng Standard</p>
                <span className="shrink-0 rounded-full bg-navy-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Bao gồm</span>
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {standardItems.map((goal) => (
                  <li key={goal} className="flex items-start gap-1.5 rounded-lg bg-paper-50 px-2.5 py-1.5 text-[12.5px] leading-5 text-slate-600">
                    <span className="mt-0.5 shrink-0 text-navy-800">✓</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-[#F0DFC4] pt-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-gold-500">Nâng cấp Elite</p>
                <span className="shrink-0 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-900">Mới</span>
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {eliteItems.map((goal) => (
                  <li key={goal} className="flex items-start gap-1.5 rounded-lg bg-[#FFF8E8] px-2.5 py-1.5 text-[12.5px] leading-5 text-slate-600">
                    <span className="mt-0.5 shrink-0 text-gold-500">✦</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-[#F0DFC4] pt-4">
              <div className="flex items-baseline justify-between gap-4 py-1">
                <span className="text-sm text-slate-600">Học phí</span>
                <span className="text-base font-bold text-navy-800">{data.pricing.pre}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-[#F0DFC4] py-1 pt-2">
                <span className="text-sm text-slate-600">Administrative fee</span>
                <span className="text-base font-bold text-navy-800">{data.pricing.post}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-400">{data.pricing.note}</p>
              <p className="mt-1.5 text-[10.5px] leading-4 text-slate-400">
                Để đảm bảo tính độc quyền và sự riêng tư cho các mentor, chúng tôi chỉ cung cấp thông tin liên hệ của mentor trực tiếp cho học viên đã đăng ký.
              </p>
            </div>

            <div className="mt-4 flex gap-2 rounded-xl border border-[#E9C981] bg-[#FFF8E8] px-3.5 py-2.5 text-xs font-semibold leading-5 text-navy-800">
              <span className="shrink-0 text-gold-500">✦</span>
              <span>Số lượng học viên Elite giới hạn mỗi học kỳ để đảm bảo chất lượng đồng hành.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FitForSection({ items, subtitle }: { items: NonNullable<PitchData["fitFor"]>; subtitle?: string }) {
  const gridCols = items.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Phù hợp cho ai?</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">
          {subtitle ?? "Dành cho những bạn muốn đi Pháp với lộ trình rõ ràng hơn"}
        </h2>
      </div>
      <div className={`mx-auto mt-8 grid gap-5 rounded-[28px] border border-paper-200 bg-white p-6 shadow-card ${gridCols} md:p-8`}>
        {items.map((item) => (
          <div key={item.title} className="md:border-l md:border-paper-200 md:pl-6 md:first:border-l-0 md:first:pl-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF3DF] text-gold-500">✦</span>
            <h3 className="mt-3 font-display text-lg font-semibold text-navy-800">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Elite page: reassurance that Standard's foundation is still fully included. */
export function StandardFoundationSection() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Nền tảng Standard</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">
          Bạn vẫn nhận đầy đủ những điểm mạnh nhất của Standard
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Elite không bỏ qua phần nền tảng. Học viên vẫn được đồng hành từ mentor, sửa hồ sơ, portfolio, giao lưu văn hoá Pháp
          đến tối ưu chi phí sinh hoạt — sau đó mới nâng cấp thêm chiến lược học bổng và trường top.
        </p>
      </div>
      <div className="mx-auto mt-10 grid gap-5 md:grid-cols-3">
        {standardFoundationCards.map((card) => (
          <div key={card.title} className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-white">✓</span>
              {card.badge && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-600">
                  {card.badge}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-navy-800">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-2xl rounded-xl bg-navy-800/5 px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-navy-800">
        Elite = toàn bộ nền tảng mạnh nhất của Standard + chiến lược nâng cấp cho học bổng, grande école và trường top
      </p>
    </div>
  );
}

/* Elite page: two-column comparison of Standard foundation vs. Elite upgrade. */
export function EliteComparison({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Vì sao Elite khác Standard?</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
        {subtitle && <p className="mt-4 text-sm leading-7 text-slate-500">{subtitle}</p>}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-[22px] border border-navy-800/15 bg-white p-7 shadow-card">
          <span className="rounded-full bg-navy-800 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">Bao gồm Standard</span>
          <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{eliteComparison.standard.title}</h3>
          <ul className="mt-5 space-y-2.5">
            {eliteComparison.standard.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl bg-paper-50 px-3 py-2.5 text-[15px] leading-6 text-slate-600">
                <span className="mt-0.5 text-navy-800">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[22px] border border-gold-500/40 bg-[#FFFCF5] p-7 shadow-[0_18px_44px_rgba(201,154,66,.14)]">
          <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-900">Nâng cấp Elite</span>
          <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{eliteComparison.elite.title}</h3>
          <ul className="mt-5 space-y-2.5">
            {eliteComparison.elite.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[15px] leading-6 text-slate-600">
                <span className="mt-0.5 text-gold-500">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Pitch page: problems the student faces. */
export function ProblemSection({ title, problems, overline }: { title: string; problems: string[]; overline?: string }) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">{overline ?? "Trước khi bắt đầu"}</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
      </div>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {problems.map((p, i) => (
          <li key={p} className="flex items-start gap-3 rounded-2xl border border-paper-200 bg-white p-4 text-[15px] leading-7 text-slate-600 shadow-card">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
              {i + 1}
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Pitch page: 4 premium difference blocks. */
export function DifferenceGrid({
  title,
  items,
  overline,
}: {
  title: string;
  items: { title: string; text: string; badge?: string; note?: string; highlight?: string; link?: { label: string; href: string } }[];
  overline?: string;
}) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">{overline ?? "Điểm khác biệt"}</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {items.map((d, i) => {
          const textParts = d.highlight ? d.text.split(d.highlight) : null;
          return (
            <div key={d.title} className={`rounded-2xl border p-6 shadow-card ${i === 0 ? "border-blue-200 bg-blue-50/60" : "border-paper-200 bg-white"}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-white px-3 py-1 font-display text-sm font-semibold text-gold-500 shadow-sm">{String(i + 1).padStart(2, "0")}</span>
                {d.badge && <span className="rounded-full bg-[#FFF8E8] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#8A6D2F]">{d.badge}</span>}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{d.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">
                {textParts ? (
                  <>
                    {textParts[0]}
                    <strong className="font-semibold text-[#8A6D2F]">{d.highlight}</strong>
                    {textParts[1]}
                  </>
                ) : (
                  d.text
                )}
              </p>
              {d.note ? <p className="mt-2 text-xs leading-5 text-slate-400">{d.note}</p> : null}
              {d.link ? (
                <a href={d.link.href} className="mt-4 inline-flex text-sm font-semibold text-blue-600 underline-offset-4 hover:underline">
                  {d.link.label}
                </a>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Pitch page: two-column "what's included" (before / after result). */
export function IncludedColumns({ pre, post }: { pre: { title: string; badge?: string; items: string[] }; post: { title: string; badge?: string; items: string[] } }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
      {[pre, post].map((col, idx) => (
        <div key={col.title} className={`rounded-[22px] border p-7 shadow-card ${idx === 1 ? "border-gold-500/40 bg-[#FBF7EF]" : "border-blue-100 bg-white"}`}>
          <div className="flex items-center justify-between gap-4">
            <p className={`text-xs font-bold uppercase tracking-wide ${idx === 1 ? "text-[#8A6D2F]" : "text-blue-600"}`}>{col.title}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${idx === 1 ? "bg-white text-[#8A6D2F]" : "bg-blue-50 text-blue-600"}`}>
              {col.badge ?? `${col.items.length} hạng mục`}
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {col.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-600">
                <svg className="mt-1 h-4 w-4 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* Pitch page: folded (accordion) timeline with detailed body per step. */
export function TimelineSteps({ title, steps = mentoringProcess }: { title: string; steps?: ProcessStep[] }) {
  return (
    <div id="lo-trinh" className="mx-auto max-w-4xl scroll-mt-24">
      <div className="text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Quy trình làm việc</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
        <p className="mt-3 text-sm text-slate-500">Mở từng bước để xem việc cần làm và đầu ra chính.</p>
      </div>
      <div className="mt-8 grid gap-3">
        {steps.map((step, i) => (
          <details key={step.title} className="group rounded-2xl border border-paper-200 bg-white shadow-card transition-colors open:border-blue-200 open:bg-blue-50/35">
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 marker:hidden [&::-webkit-details-marker]:hidden md:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display text-base font-semibold text-white shadow-sm">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-6 text-navy-800 md:text-[17px]">{step.title}</span>
                {step.summary ? <span className="mt-1 block text-sm leading-5 text-slate-500">{step.summary}</span> : null}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xl leading-none text-blue-600 transition-transform duration-200 group-open:rotate-45 group-open:bg-white">+</span>
            </summary>
            <div className="border-t border-blue-100 px-4 pb-5 pt-4 md:px-5">
              {step.body.map((block, bi) =>
                block.type === "p" ? (
                  <p key={bi} className="rounded-xl bg-white px-4 py-3 text-sm leading-6 text-slate-600">{block.text}</p>
                ) : (
                  <ul key={bi} className="space-y-2">
                    {block.items.map((item, itemIndex) => (
                      <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-sm leading-6 text-slate-600 shadow-sm">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                          {itemIndex + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

type RoadmapItem = { step?: number; title: string; summary: string; accent?: boolean };

function getRoadmapIconSlug(title: string): RoadmapIconSlug {
  if (title.includes("Khởi động")) return "target";
  if (title.includes("Ghép mentor")) return "mentor";
  if (title.includes("Chốt lịch buổi chiến lược")) return "calendar";
  if (title.includes("Đánh giá hồ sơ")) return "checklistDocument";
  if (title.includes("timeline")) return "timeline";
  if (title.includes("tiếng Pháp")) return "language";
  if (title.includes("Portfolio")) return "portfolio";
  if (title.includes("bộ hồ sơ ứng tuyển")) return "folder";
  if (title.includes("Biến hồ sơ") || title.includes("Luyện phỏng vấn")) return "microphone";
  if (title.includes("Review hồ sơ")) return "review";
  if (title.includes("Chuẩn bị giấy tờ")) return "document";
  if (title.includes("feedback")) return "people";
  if (title.includes("Campus France") && title.includes("hồ sơ")) return "university";
  if (title.includes("lịch hẹn Campus France")) return "calendarCheck";
  if (title.includes("Mock interview")) return "interview";
  if (title.includes("visa")) return "passport";
  if (title.includes("tìm nhà")) return "house";
  if (title.includes("hỗ trợ tiền nhà")) return "euroSupport";
  if (title.includes("ngân hàng")) return "bankCard";
  if (title.includes("SIM")) return "simTransport";
  if (title.includes("30 ngày đầu")) return "calendarSupport";
  if (title.includes("Q&A")) return "question";
  return "document";
}

export function ApplyRoadmap({ title, steps }: { title: string; steps: ProcessStep[] }) {
  const item = (stepNumber: number): RoadmapItem => {
    const step = steps[stepNumber - 1];
    return {
      step: stepNumber,
      title: step.title,
      summary: step.summary ?? "",
    };
  };

  const groups: { time: string; label: string; tone: string; illustration?: string; illustrationClass?: string; extraIllustration?: string; extraClass?: string; items: RoadmapItem[] }[] = [
    {
      time: "2 năm trước khi ứng tuyển",
      label: "Xây nền tảng",
      tone: "bg-blue-50 text-blue-600 border-blue-100",
      illustration: "/roadmap/01_french_school_building.png",
      illustrationClass: "mt-7 w-52 translate-x-2",
      items: [
        item(1),
        item(2),
        item(3),
        item(4),
        item(5),
        {
          title: "Giao lưu tiếng Pháp & văn hoá Pháp định kì",
          summary: "Xây nền tảng ngôn ngữ sớm để sẵn sàng cho hồ sơ, phỏng vấn và cuộc sống tại Pháp.",
          accent: true,
        },
        item(8),
      ],
    },
    {
      time: "1 năm trước khi ứng tuyển",
      label: "Hoàn thiện chiến lược",
      tone: "bg-[#FBF7EF] text-[#8A6D2F] border-gold-500/30",
      illustration: "/roadmap/02_paris_cafe.png",
      illustrationClass: "mt-7 w-52",
      items: [item(6), item(10), item(9)],
    },
    {
      time: "6 tháng trước khi ứng tuyển",
      label: "Tăng chất lượng hồ sơ",
      tone: "bg-white text-navy-800 border-paper-200",
      illustration: "/roadmap/11_paper_plane.png",
      illustrationClass: "mt-6 w-40 translate-x-3",
      items: [item(7), item(11)],
    },
    {
      time: "Trong khi ứng tuyển",
      label: "Campus France",
      tone: "bg-blue-50 text-blue-600 border-blue-100",
      items: [
        {
          title: "Hỗ trợ hồ sơ Campus France",
          summary: "Rà soát thông tin, định hướng cách trình bày parcours, ngành học và kế hoạch tại Pháp sao cho rõ ràng, nhất quán.",
        },
        {
          title: "Hỗ trợ lấy lịch hẹn Campus France sớm",
          summary: "Theo dõi timeline và hỗ trợ chuẩn bị các bước cần thiết để chủ động hơn trong giai đoạn đặt lịch và nộp hồ sơ.",
        },
        {
          title: "Mock interview theo hồ sơ thật",
          summary: "Luyện phỏng vấn với câu hỏi dựa trên chính profile, ngành học, trường mục tiêu và kế hoạch sau tốt nghiệp của học viên.",
        },
      ],
    },
    {
      time: "Sau khi có kết quả",
      label: "Chuẩn bị sang Pháp",
      tone: "bg-navy-900 text-white border-navy-900",
      illustration: "/roadmap/04_travel_documents_suitcase.png",
      illustrationClass: "mt-20 w-48 -translate-x-10",
      items: [
        { title: "Hỗ trợ làm visa & giấy tờ sau admission", summary: "Rà soát các bước quan trọng sau khi có kết quả." },
        { title: "Hướng dẫn tìm nhà/ký túc xá/studio", summary: "Chuẩn bị phương án nhà ở phù hợp với thành phố và ngân sách." },
        { title: "Hướng dẫn xin hỗ trợ tiền nhà và tiền ăn", summary: "Giúp học viên hiểu các hỗ trợ sinh hoạt có thể chuẩn bị tại Pháp." },
        {
          title: "Mở tài khoản ngân hàng & bảo hiểm",
          summary:
            "Hướng dẫn các bước cần chuẩn bị để mở tài khoản, chọn bảo hiểm phù hợp và tránh bối rối trong những ngày đầu sang Pháp.",
        },
        {
          title: "SIM, transport, chi phí ban đầu",
          summary:
            "Dự trù các khoản chi thực tế như SIM, đi lại, nhà ở, đồ dùng cá nhân và ngân sách sinh hoạt tháng đầu tiên.",
        },
        {
          title: "Hỗ trợ 30 ngày đầu tại Pháp",
          summary:
            "Đồng hành qua checklist ổn định cuộc sống: giấy tờ, lịch hẹn, việc cần làm và các lưu ý quan trọng sau khi đến Pháp.",
        },
        {
          title: "Q&A về hành chính, chi phí và cuộc sống",
          summary:
            "Giải đáp các câu hỏi thực tế về thủ tục, ngân sách, nhà ở, đi lại và kinh nghiệm sống sinh viên tại Pháp.",
        },
      ],
    },
  ];

  return (
    <div id="lo-trinh" className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden rounded-[32px] bg-[#FFFCF5] px-4 py-12 shadow-[0_18px_60px_rgba(15,35,72,.08)] md:px-10 md:py-16">
      <img src="/roadmap/03_eiffel_bridge.png" alt="" className="pointer-events-none absolute right-8 top-8 hidden w-40 opacity-90 drop-shadow-[0_12px_22px_rgba(15,35,72,.12)] md:block" />
      <div className="pointer-events-none absolute left-8 top-44 hidden text-4xl opacity-30 md:block">☁️</div>
      <div className="pointer-events-none absolute bottom-24 right-10 hidden text-4xl opacity-30 md:block">☁️</div>

      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">• Roadmap Apply Pháp •</p>
        <h2 className="font-display text-[34px] font-semibold leading-tight text-navy-800 md:text-[48px]">{title}</h2>
        <p className="mt-4 text-sm leading-6 text-slate-500 md:text-base">
          Lộ trình được chia theo mốc thời gian để bạn biết nên chuẩn bị gì trước, việc nào làm sau.
        </p>
      </div>

      <div className="relative mt-12">
        <svg className="pointer-events-none absolute left-[13%] top-8 hidden h-[calc(100%-2rem)] w-[28%] md:block" viewBox="0 0 260 1120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 0 C20 90 235 155 92 255 C-10 330 228 420 120 520 C5 625 232 710 108 820 C15 900 180 980 92 1120" fill="none" stroke="#F0DFC4" strokeWidth="54" strokeLinecap="round" />
          <path d="M150 0 C20 90 235 155 92 255 C-10 330 228 420 120 520 C5 625 232 710 108 820 C15 900 180 980 92 1120" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeDasharray="20 20" />
        </svg>

        <div className="space-y-8 md:space-y-10">
          {groups.map((group, groupIndex) => (
            <section key={group.time} className="relative grid gap-5 md:grid-cols-[310px_1fr] md:gap-10">
              <div className="relative z-10 flex min-h-[190px] items-start gap-4 md:justify-end md:text-left">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 bg-blue-600 font-display text-xl font-semibold text-white shadow-card">
                  {groupIndex + 1}
                </div>
                <div className="relative min-w-0 flex-1">
                  <div className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${group.tone}`}>
                    {group.label}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-8 text-navy-800">
                    {group.time}
                  </h3>
                  <div className="mt-4 hidden md:block">
                    {group.illustration ? (
                      <img
                        src={group.illustration}
                        alt=""
                        className={`object-contain drop-shadow-[0_14px_24px_rgba(15,35,72,.12)] ${group.illustrationClass ?? ""}`}
                      />
                    ) : null}
                    {group.extraIllustration ? (
                      <img
                        src={group.extraIllustration}
                        alt=""
                        className={`hidden object-contain drop-shadow-[0_14px_24px_rgba(15,35,72,.12)] md:block ${group.extraClass ?? ""}`}
                      />
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="relative z-10 overflow-hidden rounded-[22px] border border-paper-200 bg-white/95 shadow-card backdrop-blur">
                <div className="divide-y divide-paper-200">
                  {group.items.map((roadmapItem) => {
                    const Icon = iconMap[getRoadmapIconSlug(roadmapItem.title)];

                    return (
                      <details
                        key={`${group.time}-${roadmapItem.step ?? roadmapItem.title}`}
                        className={`group transition-colors open:bg-blue-50/35 ${roadmapItem.accent ? "bg-[#FFF8E8]" : ""}`}
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden md:px-5">
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                roadmapItem.accent
                                  ? "bg-[#FFF2CF] text-[#C99A42] group-hover:bg-[#FFE8AE]"
                                  : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                              }`}
                            >
                              <Icon className="transition-transform group-hover:scale-105" />
                            </span>
                            <span className={`${roadmapItem.accent ? "text-[#8A6D2F]" : "text-navy-800"} font-semibold leading-6`}>
                              {roadmapItem.title}
                            </span>
                          </span>
                          <span className="text-lg font-bold text-blue-600 transition-transform group-open:rotate-90">›</span>
                        </summary>
                        <p className="px-16 pb-4 text-sm leading-6 text-slate-600">{roadmapItem.summary}</p>
                      </details>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xs rotate-[-2deg] rounded-2xl border border-gold-500/30 bg-white p-4 font-display text-lg leading-7 text-navy-800 shadow-card">
          Không chỉ hồ sơ, AFS đồng hành cùng bạn đến khi ổn định tại Pháp.
        </div>
        <div className="relative hidden min-h-36 w-64 md:block">
          <img src="/roadmap/06_french_house_flag.png" alt="" className="absolute right-0 bottom-0 w-48 object-contain drop-shadow-[0_14px_24px_rgba(15,35,72,.12)]" />
          <img src="/roadmap/12_airplane.png" alt="" className="absolute -right-4 -top-4 w-24 object-contain opacity-80 drop-shadow-[0_14px_24px_rgba(15,35,72,.12)]" />
        </div>
      </div>
    </div>
  );
}

export function EliteRoadmap({ title, stages = eliteRoadmap, note }: { title: string; stages?: typeof eliteRoadmap; note?: string }) {
  return (
    <div id="lo-trinh" className="relative mx-auto max-w-5xl scroll-mt-24 overflow-hidden rounded-[32px] border border-gold-500/25 bg-[#FFFCF5] px-4 py-12 shadow-[0_18px_60px_rgba(201,154,66,.14)] md:px-10 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-500">• Roadmap Elite •</p>
        <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">{title}</h2>
        <p className="mt-4 text-sm leading-6 text-slate-500">Lộ trình được chia theo mốc thời gian để bạn biết nên chuẩn bị gì trước, việc nào làm sau.</p>
      </div>

      <div className="mt-10 space-y-5">
        {stages.map((stage, i) => (
          <div key={stage.time} className="grid gap-4 rounded-[22px] border border-[#F0DFC4] bg-white/95 p-6 shadow-card md:grid-cols-[220px_1fr] md:gap-8">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-900 font-display text-lg font-semibold text-white shadow-card">
                {i + 1}
              </div>
              <p className="mt-3 inline-flex rounded-full border border-gold-500/40 bg-[#FBF7EF] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#8A6D2F]">
                {stage.label}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-6 text-navy-800">{stage.time}</h3>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {stage.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl bg-[#FBF7EF]/60 px-3 py-2.5 text-sm leading-6 text-slate-600">
                  <span className="mt-0.5 text-gold-500">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {note ? (
        <p className="mt-8 rounded-2xl border border-gold-500/30 bg-[#FFF8E8] px-5 py-4 text-center font-display text-lg leading-7 text-navy-800">
          {note}
        </p>
      ) : null}
    </div>
  );
}

/* Pitch page: pricing box with split payment. */
export function PricingBox({ pricing, cta }: { pricing: PitchData["pricing"]; cta: string }) {
  return (
    <div className="mx-auto max-w-5xl rounded-[24px] border border-paper-200 bg-white p-6 shadow-card md:grid md:grid-cols-[.9fr_1.1fr] md:gap-6 md:p-8">
      <div className="rounded-2xl bg-blue-50 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Học phí</p>
        <h2 className="mt-2 font-display text-[28px] font-semibold leading-9 text-navy-800">{pricing.title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">{pricing.note}</p>
        {pricing.award && (
          <p className="mt-4 rounded-xl border border-gold-500/30 bg-white px-4 py-3 text-sm font-semibold leading-6 text-navy-800">
            {pricing.award}
          </p>
        )}
      </div>
      <div>
      <div className="rounded-2xl bg-navy-900 p-6 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Tổng giá trị gói</p>
        <p className="mt-1 font-display text-4xl font-semibold text-gold-500">{pricing.total}</p>
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex items-baseline justify-between gap-4 rounded-xl bg-paper-50 px-4 py-3">
          <span className="text-sm text-slate-600">Học phí</span>
          <span className="font-semibold text-navy-800">{pricing.pre}</span>
        </div>
        <div className="flex items-baseline justify-between gap-4 rounded-xl bg-paper-50 px-4 py-3">
          <span className="text-sm text-slate-600">Phần thanh toán sau khi có kết quả</span>
          <span className="font-semibold text-navy-800">{pricing.post}</span>
        </div>
      </div>
      <Button href="/dat-lich" className="mt-6 w-full">{cta}</Button>
      </div>
    </div>
  );
}

/* Full pitch page composed from the reusable sections above. */
export function PitchPage({ data }: { data: PitchData }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PitchHero data={data} />

        {data.fitFor ? (
          <Section bg="paper">
            <FitForSection
              items={data.fitFor}
              subtitle={data.slug === "hoc-bong" ? "Dành cho những bạn nhắm tới học bổng và trường top tại Pháp" : undefined}
            />
          </Section>
        ) : null}

        {data.slug === "hoc-bong" && (
          <Section>
            <StandardFoundationSection />
          </Section>
        )}

        <Section>
          <ProblemSection
            title={data.problemTitle}
            problems={data.problems}
            overline={data.slug === "hoc-bong" ? "Vì sao bạn cần Elite?" : undefined}
          />
        </Section>

        <Section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
              {data.slug === "hoc-bong" ? "Elite bao gồm những gì?" : "Gói bao gồm những gì"}
            </p>
            <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">Hỗ trợ từ lúc chuẩn bị hồ sơ đến khi sang Pháp</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {data.slug === "hoc-bong"
                ? "Trước khi đi vào phần nâng cấp Elite, học viên đã có toàn bộ nền tảng Standard: mentor, sửa hồ sơ 24 tháng, portfolio chuyên ngành, giao lưu văn hoá Pháp và hỗ trợ tối ưu chi phí tại Pháp."
                : "Một lộ trình có đầu việc rõ ràng, không chỉ dừng ở việc sửa giấy tờ."}
            </p>
          </div>
          <IncludedColumns pre={data.includedPre} post={data.includedPost} />
        </Section>

        <Section bg="paper">
          {data.slug === "hoc-bong" ? (
            <EliteComparison title={data.differenceTitle} subtitle={data.differenceSubtitle} />
          ) : (
            <DifferenceGrid title={data.differenceTitle} items={data.differences} />
          )}
        </Section>

        <Section>
          {data.slug === "apply-phap" ? (
            <ApplyRoadmap title={data.timelineTitle} steps={applyPhapProcess} />
          ) : data.slug === "hoc-bong" ? (
            <EliteRoadmap
              title={data.timelineTitle}
              note="Elite đồng hành cùng bạn từ chiến lược học bổng đầu tiên đến khi ổn định cuộc sống tại Pháp."
            />
          ) : (
            <TimelineSteps title={data.timelineTitle} steps={mentoringProcess} />
          )}
        </Section>

        {(data.slug === "apply-phap" || data.slug === "hoc-bong") && (
          <Section>
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Cảm nhận học viên</p>
              <h2 className="font-display text-[28px] font-semibold leading-9 text-navy-800 md:text-[34px]">Học viên nói gì sau chương trình?</h2>
            </div>
            <p className="mt-6 text-center text-sm text-slate-400">← Kéo để xem thêm cảm nhận →</p>
            <div className="mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
              {(data.slug === "apply-phap" ? applyPhapTestimonials : eliteTestimonials).map((t) => (
                <div key={t.name} className="flex w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-paper-200 bg-white p-6 shadow-card sm:w-[360px]">
                  <span aria-hidden className="font-display text-3xl leading-none text-gold-500">“</span>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-slate-600">{t.quote}</p>
                  <p className="mt-4 text-sm font-semibold text-navy-800">— {t.name}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {(data.slug === "apply-phap" || data.slug === "hoc-bong") && (
          <Section bg="paper">
            <GallerySlider
              eyebrow="Đời sống du học"
              title="Du học Pháp không khó"
              images={data.slug === "apply-phap" ? applyPhapGallery : hocBongGallery}
            />
          </Section>
        )}

        {data.slug === "hoc-bong" && (
          <Section bg="navy" className="relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,211,130,.16),transparent_35%)]" />
            <div className="relative mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold-500">Elite Program</p>
              <h2 className="font-display text-[28px] font-semibold leading-9 text-white md:text-[34px]">
                Bạn đang nhắm học bổng hoặc trường top tại Pháp?
              </h2>
              <p className="mt-4 text-white/80">
                Đặt một buổi tư vấn chiến lược Elite để cùng rà soát hồ sơ và xây lộ trình ứng tuyển phù hợp.
              </p>
              <div className="mt-8 flex justify-center">
                <SessionPurchase
                  name={data.pageTitle}
                  price={data.pricing.pre}
                  duration="Học kỳ đầu tiên"
                  label={data.pricingCta}
                  preliminary
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-gold-500 px-6 text-[15px] font-semibold text-navy-900 transition-colors hover:bg-gold-500/90"
                />
              </div>
            </div>
          </Section>
        )}

        {data.slug !== "apply-phap" && data.slug !== "hoc-bong" && (
          <Section bg="navy">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-[28px] font-semibold leading-9 text-white md:text-[34px]">Sẵn sàng bắt đầu?</h2>
              <p className="mt-4 text-white/80">Đặt một buổi trao đổi để chúng tôi cùng bạn rà soát hồ sơ và xây lộ trình phù hợp.</p>
              <div className="mt-8 flex justify-center">
                <Button href="/dat-lich" variant="onDark">{data.heroCta}</Button>
              </div>
            </div>
          </Section>
        )}
      </main>
      <Footer />
    </>
  );
}
