"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { quizQuestions, type QuizQuestion } from "@/lib/quiz-config";

type Answers = Record<string, string | string[]>;

const DRAFT_KEY = "quiz-draft-v1";

export default function QuizPage() {
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = quizQuestions.length;
  const question = quizQuestions[step];
  const progress = Math.max(8, Math.round(((step + 1) / total) * 100));

  useEffect(() => {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      try {
        const draft = JSON.parse(raw);
        if (draft.answers && Object.keys(draft.answers).length > 0) {
          // Restoring a persisted user draft is an intentional one-time client synchronization.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setAnswers(draft.answers);
          setStep(Math.min(draft.step ?? 0, total - 1));
        }
      } catch {
        localStorage.removeItem(DRAFT_KEY);
      }
    }
  }, [total]);

  useEffect(() => {
    if (started) localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, step }));
  }, [answers, step, started]);

  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
  }, []);

  const isAnswered = (q: QuizQuestion) => {
    const a = answers[q.id];
    if (q.type === "multi") return Array.isArray(a) && a.length > 0;
    return typeof a === "string" && a.length > 0;
  };

  const selectSingle = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => {
      setStep((s) => Math.min(s + 1, total - 1));
    }, 300);
  };

  const toggleMulti = (value: string) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[question.id]) ? (prev[question.id] as string[]) : [];
      if (current.includes(value)) {
        return { ...prev, [question.id]: current.filter((v) => v !== value) };
      }
      if (question.maxSelect && current.length >= question.maxSelect) return prev;
      return { ...prev, [question.id]: [...current, value] };
    });
  };

  const submit = () => {
    localStorage.removeItem(DRAFT_KEY);
    const params = new URLSearchParams({
      name: typeof answers.name === "string" ? answers.name.trim().split(" ").pop() ?? "" : "",
      field: typeof answers.field === "string" ? answers.field : "",
    });
    router.push(`/kiem-tra-ho-so/ket-qua?${params.toString()}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-blue-50">
      <header className="flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="font-display text-base font-semibold text-navy-900">
          AFS
        </Link>
        <Link href="/" className="text-sm font-medium text-slate-600 hover:text-navy-800">
          Thoát
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pb-16 pt-6 md:pt-12">
        <div className="w-full max-w-[640px]">
          {!started ? (
            <div className="rounded-[16px] border border-[#EAECF0] bg-white p-8 text-center shadow-card md:p-12">
              <h1 className="font-display text-[28px] leading-9 font-semibold text-navy-800 md:text-4xl md:leading-tight">
                Kiểm tra hồ sơ du học Pháp của bạn
              </h1>
              <p className="mt-4 text-slate-600">
                14 câu hỏi · khoảng 5 phút. Nhận đánh giá sơ bộ và checklist cá nhân hóa — miễn phí.
              </p>
              <button
                onClick={() => setStarted(true)}
                className="mt-8 h-13 w-full rounded-[12px] bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-cta transition-colors hover:bg-blue-500 sm:w-auto"
              >
                {Object.keys(answers).length > 0 ? "Tiếp tục bài kiểm tra của bạn →" : "Bắt đầu →"}
              </button>
              <p className="mt-4 text-[13px] text-slate-400">
                Không cần tài khoản. Chúng tôi không chia sẻ thông tin của bạn.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-slate-600">
                  <span>Bước {step + 1} / {total}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#EAECF0]">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="rounded-[16px] border border-[#EAECF0] bg-white p-6 shadow-card md:p-10">
                <h2 className="font-display text-2xl font-semibold text-navy-800 md:text-[28px] md:leading-9">
                  {question.title}
                </h2>
                {question.caption && <p className="mt-2 text-sm text-slate-400">{question.caption}</p>}

                {question.type !== "text" ? (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {question.options?.map((opt) => {
                      const selected =
                        question.type === "multi"
                          ? Array.isArray(answers[question.id]) && (answers[question.id] as string[]).includes(opt.value)
                          : answers[question.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() =>
                            question.type === "multi" ? toggleMulti(opt.value) : selectSingle(opt.value)
                          }
                          className={`flex min-h-14 items-center justify-between rounded-[12px] border px-4 py-3 text-left transition-colors ${
                            selected
                              ? "border-blue-600 bg-blue-100 text-navy-800"
                              : "border-[#D0D5DD] bg-white text-slate-600 hover:border-blue-500 hover:bg-blue-50"
                          }`}
                        >
                          <span>
                            <span className="block text-[15px] font-medium">{opt.label}</span>
                            {opt.sublabel && <span className="block text-xs text-slate-400">{opt.sublabel}</span>}
                          </span>
                          {selected && (
                            <svg className="h-5 w-5 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <input
                    autoFocus
                    value={typeof answers[question.id] === "string" ? answers[question.id] : ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [question.id]: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && isAnswered(question)) setStep((s) => Math.min(s + 1, total - 1));
                    }}
                    placeholder={question.placeholder}
                    className="mt-6 h-13 w-full rounded-[12px] border border-[#D0D5DD] px-4 text-[15px] outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30"
                  />
                )}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="text-sm font-medium text-slate-600 disabled:opacity-0"
                >
                  ← Quay lại
                </button>
                {(question.type === "multi" || question.type === "text" || step === total - 1) && (
                  <button
                    onClick={() => step === total - 1 ? submit() : setStep((s) => Math.min(s + 1, total - 1))}
                    disabled={!isAnswered(question)}
                    className="rounded-[12px] bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {step === total - 1 ? "Nhận kết quả →" : "Tiếp tục →"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
