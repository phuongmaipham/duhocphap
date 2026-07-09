import { NextResponse } from "next/server";

const NOTIFY_EMAIL = "phuongmaipham@icloud.com";

type RegisterPayload = {
  program?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  status?: string;
  major?: string;
  gpa?: string;
  frenchLevel?: string;
  englishLevel?: string;
  hasPortfolio?: string;
  intake?: string;
  languageTrack?: string;
  fieldInterest?: string;
  tuitionBudget?: string;
  livingBudget?: string;
  mainGoals?: string[];
  question?: string;
  preferredDays?: string[];
  preferredTimeWeekday?: string[];
  preferredTimeWeekend?: string[];
};

function summarize(p: RegisterPayload) {
  const lines = [
    `Chương trình: ${p.program ?? "-"}`,
    `Họ tên: ${p.name ?? "-"}`,
    `Email: ${p.email ?? "-"}`,
    `SĐT/Zalo: ${p.phone ?? "-"}`,
    `Vai trò: ${p.role ?? "-"}`,
    `Tình trạng hiện tại: ${p.status ?? "-"}`,
    `Ngành: ${p.major ?? "-"}`,
    `GPA/học lực: ${p.gpa ?? "-"}`,
    `Tiếng Pháp: ${p.frenchLevel ?? "-"}`,
    `Tiếng Anh: ${p.englishLevel ?? "-"}`,
    `CV/portfolio: ${p.hasPortfolio ?? "-"}`,
    `Muốn đi kỳ: ${p.intake ?? "-"}`,
    `Ngôn ngữ học: ${p.languageTrack ?? "-"}`,
    `Ngành quan tâm: ${p.fieldInterest ?? "-"}`,
    `Ngân sách học phí: ${p.tuitionBudget || "-"}`,
    `Ngân sách sinh hoạt/tháng: ${p.livingBudget || "-"}`,
    `Mục tiêu ưu tiên: ${(p.mainGoals ?? []).join(", ") || "-"}`,
    `Câu hỏi chính: ${p.question ?? "-"}`,
    `Ngày mong muốn: ${(p.preferredDays ?? []).join(", ") || "-"}`,
    `Khung giờ trong tuần: ${(p.preferredTimeWeekday ?? []).join(", ") || "-"}`,
    `Khung giờ cuối tuần: ${(p.preferredTimeWeekend ?? []).join(", ") || "-"}`,
  ];
  return lines.join("\n");
}

async function sendEmail(p: RegisterPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[register] RESEND_API_KEY not set — skipping email notification.");
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL ?? "AFS Registrations <onboarding@resend.dev>",
      to: [NOTIFY_EMAIL],
      subject: `Hồ sơ sơ bộ mới — ${p.name ?? "Chưa rõ tên"}`,
      text: summarize(p),
    }),
  });
  if (!res.ok) throw new Error(`Resend API error: ${res.status} ${await res.text()}`);
}

async function sendWhatsApp(p: RegisterPayload) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g. "whatsapp:+14155238886"
  if (!sid || !token || !from) {
    console.warn("[register] Twilio WhatsApp env vars not set — skipping WhatsApp notification.");
    return;
  }
  if (!p.phone) return;
  const toNumber = p.phone.trim().startsWith("+") ? p.phone.trim() : `+84${p.phone.trim().replace(/^0/, "")}`;
  const body = new URLSearchParams({
    From: from,
    To: `whatsapp:${toNumber}`,
    Body: `Chào ${p.name ?? "bạn"}, AFS đã nhận được hồ sơ đăng ký sơ bộ cho chương trình "${p.program ?? ""}". Chúng tôi sẽ liên hệ trong vòng 24h để xác nhận lịch trao đổi với mentor. Cảm ơn bạn!`,
  });
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
  if (!res.ok) throw new Error(`Twilio API error: ${res.status} ${await res.text()}`);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as RegisterPayload;

  const results = await Promise.allSettled([sendEmail(payload), sendWhatsApp(payload)]);
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.error(`[register] notification ${i === 0 ? "email" : "whatsapp"} failed:`, r.reason);
    }
  });

  // Always respond success to the client — a notification-delivery failure shouldn't
  // block the student from seeing the confirmation screen. Failures are logged above
  // for follow-up; wire a persistence layer (DB, Sheet, CRM) here if you need a record
  // that survives even when both notifications fail.
  return NextResponse.json({ ok: true });
}
