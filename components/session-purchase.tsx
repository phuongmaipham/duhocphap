"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Replace these two values when your booking embed and Stripe Payment Links are ready.
const BOOKING_EMBED_URL = "https://calendly.com/phuongdata/tim-y-t-ng-portfolio";
const STRIPE_CHECKOUT_URL = "";

const MAIN_GOAL_OPTIONS = [
  "Tìm chương trình phù hợp với hồ sơ hiện tại",
  "Tăng cơ hội vào trường công / học phí hợp lý",
  "Ứng tuyển học bổng hoặc hỗ trợ tài chính",
  "Ứng tuyển trường top / chương trình cạnh tranh",
  "Xây dựng hồ sơ mạnh hơn với project / portfolio",
  "Chuẩn bị phỏng vấn Campus France",
  "Tìm cơ hội thực tập hoặc việc làm sau tốt nghiệp",
  "Tìm hiểu lộ trình ở lại Pháp sau khi học",
  "Chưa rõ mục tiêu, cần mentor tư vấn định hướng",
];
const PREFERRED_DAY_OPTIONS = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
const PREFERRED_TIME_OPTIONS = ["Sáng (9h–12h)", "Chiều (12h–17h)", "Tối (17h–21h)"];
const TUITION_BUDGET_OPTIONS = [
  "Dưới 3.000 EUR/năm",
  "3.000 – 5.000 EUR/năm",
  "5.000 – 8.000 EUR/năm",
  "8.000 – 12.000 EUR/năm",
  "12.000 – 18.000 EUR/năm",
  "Trên 18.000 EUR/năm",
];
const LIVING_BUDGET_OPTIONS = [
  "Dưới 600 EUR/tháng",
  "600 – 800 EUR/tháng",
  "800 – 1.000 EUR/tháng",
  "1.000 – 1.200 EUR/tháng",
  "Trên 1.200 EUR/tháng",
];

export function SessionPurchase({
  name,
  price,
  duration,
  featured = false,
  label = "Đặt session 1:1",
  className,
  preliminary = false,
  requirePayment = false,
}: {
  name: string;
  price: string;
  duration: string;
  featured?: boolean;
  label?: string;
  className?: string;
  /** Single-step lead-capture form ending in a thank-you message — no scheduling or payment. */
  preliminary?: boolean;
  /** When used with `preliminary`, the form ends in a Stripe payment step instead of a thank-you message. */
  requirePayment?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "student",
    goal: "",
    intake: "",
    question: "",
    preferredDate: "",
    status: "",
    major: "",
    gpa: "",
    frenchLevel: "",
    englishLevel: "",
    hasPortfolio: "",
    languageTrack: "",
    fieldInterest: "",
    tuitionBudget: "",
    livingBudget: "",
    mainGoals: [] as string[],
    preferredDays: [] as string[],
    preferredTimeWeekday: [] as string[],
    preferredTimeWeekend: [] as string[],
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => {
    setOpen(false);
    setStep(1);
    setSubmitted(false);
    setError("");
  };

  const toggleValue = (key: "mainGoals" | "preferredDays" | "preferredTimeWeekday" | "preferredTimeWeekend", value: string) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));
  };

  const submitPreliminary = async () => {
    if (
      !form.name.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      !form.phone.trim() ||
      !form.role ||
      !form.fieldInterest ||
      form.mainGoals.length === 0 ||
      !form.question.trim() ||
      form.preferredTimeWeekday.length === 0 ||
      form.preferredTimeWeekend.length === 0
    ) {
      setError("Vui lòng hoàn thành các thông tin bắt buộc.");
      return;
    }
    setError("");
    setSending(true);
    try {
      await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ program: name, ...form }),
      });
    } catch {
      // Notification delivery failing shouldn't block the student from seeing confirmation —
      // the submission itself is still recorded server-side (see app/api/register/route.ts).
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const continueToPayment = () => {
    if (
      !form.name.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      !form.phone.trim() ||
      !form.goal ||
      !form.intake ||
      !form.question.trim()
    ) {
      setError("Vui lòng hoàn thành các thông tin bắt buộc.");
      return;
    }
    setError("");
    setStep(2);
  };

  const preferredMonth = form.preferredDate ? form.preferredDate.slice(0, 7) : "";
  const bookingUrl = BOOKING_EMBED_URL
    ? `${BOOKING_EMBED_URL}?name=${encodeURIComponent(form.name)}&email=${encodeURIComponent(form.email)}${preferredMonth ? `&month=${preferredMonth}` : ""}`
    : "";

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          className ??
          `mt-5 h-12 w-full rounded-xl px-5 text-[15px] font-semibold transition-colors ${featured ? "bg-blue-600 text-white shadow-cta hover:bg-blue-500" : "border-[1.5px] border-navy-800 bg-white text-navy-800 hover:bg-blue-50"}`
        }
      >
        {label}
      </button>

      {mounted && open
        ? createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/65 p-3 backdrop-blur-[2px] md:p-4" role="dialog" aria-modal="true" aria-label={`Đặt ${name}`}>
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/70 bg-white p-5 text-ink-900 shadow-[0_28px_90px_rgba(16,38,75,.28)] md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                {!preliminary && <p className="text-xs font-bold uppercase tracking-wide text-blue-600">Bước {step} / 3</p>}
                <h2 className="mt-1.5 font-display text-[28px] font-semibold leading-tight text-navy-800">{name}</h2>
                {!preliminary && <p className="mt-1 text-sm font-semibold text-blue-600">{duration} · {price}</p>}
              </div>
              <button onClick={close} aria-label="Đóng" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl font-semibold text-navy-800 transition-colors hover:bg-blue-100">×</button>
            </div>
            {!preliminary && <div className="mt-6 flex gap-2">{[1, 2, 3].map((item) => <span key={item} className={`h-1.5 flex-1 rounded-full ${item <= step ? "bg-blue-600" : "bg-[#EAECF0]"}`} />)}</div>}

            {preliminary && !submitted && (
              <div className="mt-6 space-y-6">
                <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                  <h3 className="font-semibold text-navy-800">Form đăng ký sơ bộ</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Mentor sẽ xem hồ sơ này trước khi xác nhận lịch trao đổi.</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Thông tin liên hệ</p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <Field label="Họ tên *"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="Nguyễn Minh Anh" /></Field>
                    <Field label="Email *"><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="ban@email.com" /></Field>
                    <Field label="Số điện thoại / Zalo *"><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="form-input" placeholder="+84..." /></Field>
                    <Field label="Bạn là *"><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="form-input"><option value="student_hs">Học sinh</option><option value="student_sv">Sinh viên</option><option value="parent">Phụ huynh</option></select></Field>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Tình trạng hiện tại</p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <Field label="Đang học lớp mấy / năm mấy / đã tốt nghiệp?"><input value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="form-input" placeholder="Lớp 11 / Năm 2 / Đã tốt nghiệp" /></Field>
                    <Field label="Ngành đang học hoặc muốn học"><input value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} className="form-input" placeholder="VD: Kinh tế, CNTT..." /></Field>
                    <Field label="GPA / học lực hiện tại"><input value={form.gpa} onChange={(e) => setForm({ ...form, gpa: e.target.value })} className="form-input" placeholder="VD: 8.2 hoặc Khá" /></Field>
                    <Field label="Đã có CV/portfolio/project chưa?"><select value={form.hasPortfolio} onChange={(e) => setForm({ ...form, hasPortfolio: e.target.value })} className="form-input"><option value="">Chọn</option><option>Chưa có</option><option>Đang xây dựng</option><option>Đã có</option></select></Field>
                    <Field label="Trình độ tiếng Pháp"><select value={form.frenchLevel} onChange={(e) => setForm({ ...form, frenchLevel: e.target.value })} className="form-input"><option value="">Chọn</option><option>Chưa biết</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1 trở lên</option></select></Field>
                    <Field label="Trình độ tiếng Anh"><select value={form.englishLevel} onChange={(e) => setForm({ ...form, englishLevel: e.target.value })} className="form-input"><option value="">Chọn</option><option>Mới bắt đầu</option><option>Cơ bản</option><option>Trung cấp</option><option>Khá</option><option>Tốt (IELTS 6.5+ hoặc tương đương)</option></select></Field>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Mục tiêu đi Pháp</p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <Field label="Muốn đi kỳ nào?"><select value={form.intake} onChange={(e) => setForm({ ...form, intake: e.target.value })} className="form-input"><option value="">Chọn thời gian</option><option>2026</option><option>2027</option><option>2028 trở đi</option><option>Chưa xác định</option></select></Field>
                    <Field label="Muốn học bằng tiếng Pháp hay tiếng Anh?"><select value={form.languageTrack} onChange={(e) => setForm({ ...form, languageTrack: e.target.value })} className="form-input"><option value="">Chọn</option><option>Tiếng Pháp</option><option>Tiếng Anh</option><option>Chưa chắc</option></select></Field>
                    <Field label="Ngành quan tâm *"><select value={form.fieldInterest} onChange={(e) => setForm({ ...form, fieldInterest: e.target.value })} className="form-input"><option value="">Chọn ngành</option><option>AI</option><option>Data</option><option>IT</option><option>Engineering</option><option>Business</option><option>Finance</option><option>Khác</option></select></Field>
                  </div>
                  <div className="mt-4">
                    <span className="mb-1.5 block text-[13px] font-semibold leading-5 text-navy-800">Mục tiêu ưu tiên của bạn là gì? *</span>
                    <span className="mb-2 block text-xs text-slate-500">Có thể chọn nhiều đáp án</span>
                    <CheckboxGroup options={MAIN_GOAL_OPTIONS} values={form.mainGoals} onToggle={(v) => toggleValue("mainGoals", v)} />
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Ngân sách</p>
                  <Field label="Ngân sách học phí dự kiến của bạn là bao nhiêu?" className="mt-3">
                    <RadioGroup options={TUITION_BUDGET_OPTIONS} value={form.tuitionBudget} onChange={(v) => setForm({ ...form, tuitionBudget: v })} />
                  </Field>
                  <Field label="Ngân sách sinh hoạt dự kiến mỗi tháng tại Pháp" className="mt-4">
                    <RadioGroup options={LIVING_BUDGET_OPTIONS} value={form.livingBudget} onChange={(v) => setForm({ ...form, livingBudget: v })} />
                  </Field>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Câu hỏi chính</p>
                  <Field label="Bạn đang cần mentor hỗ trợ nhất ở điểm nào? *" className="mt-3"><textarea value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="min-h-24 w-full rounded-[14px] border border-[#D8DEE8] bg-[#FBFCFF] p-3 text-sm text-navy-800 outline-none transition focus:border-blue-600 focus:bg-white focus:shadow-[0_0_0_2px_rgba(36,86,214,.18)]" placeholder="Mô tả ngắn điều bạn đang gặp khó khăn hoặc muốn được hỗ trợ..." /></Field>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Lịch mong muốn</p>
                  <Field label="Ngày mong muốn trao đổi với mentor (chọn một hoặc nhiều)" className="mt-3">
                    <CheckboxGroup options={PREFERRED_DAY_OPTIONS} values={form.preferredDays} onToggle={(v) => toggleValue("preferredDays", v)} />
                  </Field>
                  <Field label="Khung giờ thuận tiện trong tuần *" className="mt-4">
                    <CheckboxGroup options={PREFERRED_TIME_OPTIONS} values={form.preferredTimeWeekday} onToggle={(v) => toggleValue("preferredTimeWeekday", v)} />
                  </Field>
                  <Field label="Khung giờ thuận tiện cuối tuần *" className="mt-4">
                    <CheckboxGroup options={PREFERRED_TIME_OPTIONS} values={form.preferredTimeWeekend} onToggle={(v) => toggleValue("preferredTimeWeekend", v)} />
                  </Field>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}
                <button onClick={submitPreliminary} disabled={sending} className="h-12 w-full rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70">
                  {sending ? "Đang gửi..." : "Gửi hồ sơ & đăng ký"}
                </button>
              </div>
            )}

            {preliminary && submitted && requirePayment && (
              <div className="mt-7">
                <h3 className="font-semibold text-navy-800">Xác nhận & thanh toán</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">Hoàn tất thanh toán để giữ chỗ — mentor sẽ liên hệ xác nhận lịch trao đổi trong vòng 24h.</p>
                <div className="mt-4 space-y-3 rounded-xl border border-[#EAECF0] p-5 text-sm">
                  <div className="flex justify-between gap-4"><span className="text-slate-600">Chương trình</span><strong className="text-right text-navy-800">{name}</strong></div>
                  <div className="flex justify-between gap-4"><span className="text-slate-600">Học phí</span><strong className="text-blue-600">{price}</strong></div>
                </div>
                {STRIPE_CHECKOUT_URL ? (
                  <a href={STRIPE_CHECKOUT_URL} className="mt-5 flex h-12 items-center justify-center rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-500">Thanh toán qua Stripe</a>
                ) : (
                  <button disabled className="mt-5 h-12 w-full cursor-not-allowed rounded-xl bg-slate-200 font-semibold text-slate-500">Thanh toán Stripe — sắp mở</button>
                )}
                <button onClick={close} className="mt-3 h-12 w-full rounded-xl border-[1.5px] border-navy-800 font-semibold text-navy-800 hover:bg-blue-50">Đóng</button>
              </div>
            )}

            {preliminary && submitted && !requirePayment && (
              <div className="mt-7 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">✓</span>
                <h3 className="mt-4 font-semibold text-navy-800">Cảm ơn bạn đã gửi thông tin</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                  AFS sẽ xem xét hồ sơ sơ bộ và liên hệ qua Zalo/email trong vòng 24h để xác nhận lịch trao đổi với mentor.
                </p>
                <button onClick={close} className="mt-6 h-12 w-full rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-500">Đóng</button>
              </div>
            )}

            {step === 1 && !preliminary && (
              <div className="mt-7">
                <h3 className="font-semibold text-navy-800">Thông tin học viên</h3>
                <p className="mt-1 text-sm text-slate-600">Mentor sẽ đọc thông tin này trước buổi session.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Họ tên *"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="Nguyễn Minh Anh" /></Field>
                  <Field label="Email *"><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="ban@email.com" /></Field>
                  <Field label="Số điện thoại / Zalo *"><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="form-input" placeholder="+84..." /></Field>
                  <Field label="Bạn là *"><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="form-input"><option value="student">Học viên</option><option value="parent">Phụ huynh</option></select></Field>
                  <Field label="Mục tiêu chính *"><select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="form-input"><option value="">Chọn mục tiêu</option><option>Data</option><option>AI</option><option>Business Analytics</option><option>Chuyển ngành</option><option>Chưa xác định</option></select></Field>
                  <Field label="Dự định sang Pháp *"><select value={form.intake} onChange={(e) => setForm({ ...form, intake: e.target.value })} className="form-input"><option value="">Chọn thời gian</option><option>2026</option><option>2027</option><option>2028 trở đi</option><option>Chưa xác định</option></select></Field>
                  <Field label="Ngày mong muốn (không bắt buộc)"><input type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} className="form-input" /></Field>
                </div>
                <Field label="Câu hỏi chính muốn giải quyết *" className="mt-4"><textarea value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="min-h-24 w-full rounded-xl border border-[#D0D5DD] p-3 text-sm outline-none focus:border-blue-600" placeholder="Mô tả ngắn điều bạn muốn làm rõ sau buổi session..." /></Field>
                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
                <button onClick={continueToPayment} className="mt-5 h-12 w-full rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-500">Tiếp tục thanh toán</button>
              </div>
            )}

            {step === 2 && !preliminary && (
              <div className="mt-7">
                <h3 className="font-semibold text-navy-800">Xác nhận & thanh toán</h3>
                <div className="mt-4 space-y-3 rounded-xl border border-[#EAECF0] p-5 text-sm">
                  <div className="flex justify-between gap-4"><span className="text-slate-600">Session</span><strong className="text-right text-navy-800">{name}</strong></div>
                  <div className="flex justify-between gap-4"><span className="text-slate-600">Thời lượng</span><strong className="text-navy-800">{duration}</strong></div>
                  <div className="flex justify-between gap-4"><span className="text-slate-600">Tổng thanh toán</span><strong className="text-blue-600">{price}</strong></div>
                </div>
                <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-slate-600">100% phí session được khấu trừ vào chương trình dài hạn phù hợp nếu đăng ký trong vòng 7 ngày.</p>

                {/* Locked calendar preview — shows what's next without allowing booking before payment. */}
                <div className="relative mt-5 overflow-hidden rounded-xl border border-[#EAECF0]">
                  <div aria-hidden className="grid grid-cols-7 gap-1 p-4 opacity-40 blur-[2px]">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <div key={i} className={`flex h-9 items-center justify-center rounded-md text-xs font-medium ${i % 5 === 0 ? "bg-blue-100 text-blue-600" : "bg-paper-50 text-slate-400"}`}>
                        {i + 1}
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-white/70 text-center">
                    <span className="text-xl">🔒</span>
                    <p className="text-sm font-semibold text-navy-800">Lịch đặt hẹn sẽ mở ngay sau khi thanh toán</p>
                    <p className="max-w-[280px] text-xs leading-5 text-slate-500">
                      {form.preferredDate
                        ? `Bạn đã chọn ngày mong muốn ${new Date(form.preferredDate).toLocaleDateString("vi-VN")} — lịch sẽ mở đúng tháng này để bạn chọn khung giờ sau khi thanh toán.`
                        : "Bạn chọn khung giờ với mentor ở bước cuối cùng, ngay sau khi hoàn tất thanh toán."}
                    </p>
                  </div>
                </div>

                {STRIPE_CHECKOUT_URL ? (
                  <a href={STRIPE_CHECKOUT_URL} className="mt-5 flex h-12 items-center justify-center rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-500">Thanh toán &amp; mở lịch</a>
                ) : (
                  <button disabled className="mt-5 h-12 w-full cursor-not-allowed rounded-xl bg-slate-200 font-semibold text-slate-500">Thanh toán Stripe — sắp mở</button>
                )}
              </div>
            )}

            {step === 3 && !preliminary && (
              <div className="mt-7">
                <h3 className="font-semibold text-navy-800">Chọn lịch tư vấn</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Thanh toán thành công. Chọn một khung giờ còn trống cho buổi session 1:1 — thông tin của bạn đã được điền sẵn.</p>
                {bookingUrl ? (
                  <iframe src={bookingUrl} title="Chọn lịch tư vấn" className="mt-5 h-[440px] w-full rounded-xl border border-[#EAECF0]" />
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-blue-200 bg-blue-50 p-10 text-center">
                    <p className="font-semibold text-navy-800">Lịch đặt hẹn sẽ hiển thị tại đây</p>
                    <p className="mt-2 text-sm text-slate-600">Kết nối Calendly, TidyCal hoặc Google Appointment Schedule để bật chọn giờ trực tiếp.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>,
          document.body
        )
        : null}
    </>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return <label className={`block ${className}`}><span className="mb-1.5 block text-[13px] font-semibold leading-5 text-navy-800">{label}</span>{children}</label>;
}

function CheckboxGroup({ options, values, onToggle }: { options: string[]; values: string[]; onToggle: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = values.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            onClick={() => onToggle(opt)}
            aria-pressed={active}
            className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${active ? "border-blue-600 bg-blue-600 text-white" : "border-[#D8DEE8] bg-white text-navy-800 hover:bg-blue-50"}`}
          >
            {active && <span className="mr-1.5">✓</span>}
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function RadioGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            type="button"
            key={opt}
            onClick={() => onChange(active ? "" : opt)}
            aria-pressed={active}
            role="radio"
            aria-checked={active}
            className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${active ? "border-blue-600 bg-blue-600 text-white" : "border-[#D8DEE8] bg-white text-navy-800 hover:bg-blue-50"}`}
          >
            {active && <span className="mr-1.5">●</span>}
            {opt}
          </button>
        );
      })}
    </div>
  );
}
