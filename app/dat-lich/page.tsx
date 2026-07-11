import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Section, Overline } from "@/components/ui";

export const metadata: Metadata = {
  title: "Liên hệ AFS",
  description: "Nhắn tin trực tiếp cho AFS qua Zalo, iMessage hoặc email — chúng tôi phản hồi trong vòng 24h.",
};

// Fill in the real Zalo / Messenger links when ready — the button stays disabled until then.
const ZALO_URL = "";
const MESSENGER_URL = "";
const IMESSAGE_URL = "sms:+33769995923";
const EMAIL_ADDRESS = "hello@franceprep.vn";

const contactMethods = [
  {
    name: "Zalo",
    desc: "Nhắn tin nhanh, phù hợp nếu bạn đang ở Việt Nam.",
    href: ZALO_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M12 3C7.03 3 3 6.58 3 11c0 2.5 1.3 4.73 3.35 6.2-.1.9-.5 2.15-1.35 3.3 1.55-.2 3.05-.9 4.15-1.65.9.25 1.87.4 2.85.4 4.97 0 9-3.58 9-8s-4.03-8-9-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    ),
  },
  {
    name: "Facebook Messenger",
    desc: "Nhắn tin qua fanpage Facebook của AFS.",
    href: MESSENGER_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M12 3C6.9 3 3 6.6 3 11.4c0 2.6 1.16 4.9 3.05 6.47V21l2.8-1.54c.74.2 1.53.31 2.35.31 5.1 0 9-3.6 9-8.37S17.1 3 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m7.5 12.8 3-3.2 2.4 2 3.6-3.2-3 3.3-2.4-2-3.6 3.1Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    ),
  },
  {
    name: "iMessage",
    desc: "Nhắn tin trực tiếp nếu bạn dùng iPhone/Mac.",
    href: IMESSAGE_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M12 4c5 0 8 3.13 8 7s-3 7-8 7c-.9 0-1.76-.1-2.55-.3C8.1 18.4 6.4 19 4.5 19c1.1-1.15 1.5-2.3 1.6-3.05C4.72 14.63 4 12.9 4 11c0-3.87 3-7 8-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    ),
  },
  {
    name: "Email",
    desc: "Gửi câu hỏi chi tiết, chúng tôi phản hồi trong 24h.",
    href: `mailto:${EMAIL_ADDRESS}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7"><path d="M4 6h16v12H4V6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Section className="py-16 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <Overline>Liên hệ</Overline>
            <h1 className="font-display text-[34px] font-semibold leading-tight text-navy-800 md:text-5xl md:leading-tight">
              Nhắn cho AFS ngay
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-8 text-slate-600">
              Chọn kênh bạn dùng thường xuyên nhất — chúng tôi phản hồi trong vòng 24h.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((m) => {
              const disabled = !m.href;
              return (
                <a
                  key={m.name}
                  href={disabled ? undefined : m.href}
                  aria-disabled={disabled}
                  className={`flex flex-col items-center rounded-2xl border p-8 text-center shadow-card transition-all ${
                    disabled
                      ? "cursor-not-allowed border-[#EAECF0] bg-paper-50 text-slate-400"
                      : "border-[#EAECF0] bg-white hover:-translate-y-0.5 hover:shadow-card-hover"
                  }`}
                >
                  <span className={`flex h-16 w-16 items-center justify-center rounded-full ${disabled ? "bg-slate-100 text-slate-400" : "bg-blue-50 text-blue-600"}`}>
                    {m.icon}
                  </span>
                  <h3 className={`mt-5 font-display text-xl font-semibold ${disabled ? "text-slate-400" : "text-navy-800"}`}>{m.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{disabled ? "Sắp mở" : m.desc}</p>
                </a>
              );
            })}
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-5 rounded-[24px] border border-gold-500/40 bg-[#FFFBF0] p-8 text-center shadow-card md:flex-row md:text-left">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wide text-[#8A6D2F]">Ưu đãi đăng kí</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-navy-800">Đăng kí nhận tin — nhận ngay Voucher 200k</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Để lại email để nhận cẩm nang du học Pháp và ưu đãi mới nhất từ AFS.
              </p>
            </div>
            <form
              className="flex w-full max-w-sm flex-col gap-3 sm:flex-row"
              action={`mailto:${EMAIL_ADDRESS}`}
              method="post"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Email của bạn"
                className="h-12 flex-1 rounded-[12px] border border-[#D0D5DD] bg-white px-4 text-[15px] outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
              />
              <button className="h-12 shrink-0 rounded-[12px] bg-gold-500 px-5 font-semibold text-navy-900 shadow-cta transition-colors hover:bg-gold-500/90">
                Đăng kí nhận tin
              </button>
            </form>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
