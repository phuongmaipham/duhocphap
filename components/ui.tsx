import Link from "next/link";
import type { ReactNode } from "react";

const buttonVariants = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-500 shadow-cta",
  secondary:
    "bg-white text-navy-800 border-[1.5px] border-navy-800 hover:bg-blue-50",
  ghost: "text-blue-600 hover:text-blue-500",
  onDark: "bg-white text-navy-900 hover:bg-blue-50",
} as const;

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-[12px] px-6 text-[15px] font-semibold transition-colors ${buttonVariants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

const sectionBg = {
  white: "bg-white",
  blue: "bg-blue-50",
  paper: "bg-paper-50",
  navy: "bg-gradient-to-br from-navy-900 to-[#16325E] text-white",
} as const;

export function Section({
  bg = "white",
  id,
  children,
  className = "",
  wide = false,
}: {
  bg?: keyof typeof sectionBg;
  id?: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section id={id} className={`${sectionBg[bg]} py-16 md:py-24 ${className}`}>
      <div className={`mx-auto w-full px-4 md:px-6 ${wide ? "max-w-[1360px]" : "max-w-[1200px]"}`}>{children}</div>
    </section>
  );
}

export function Overline({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`mb-3 text-xs font-semibold uppercase tracking-[0.08em] ${
        onDark ? "text-blue-100" : "text-blue-600"
      }`}
    >
      {children}
    </p>
  );
}

export function H2({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <h2
      className={`font-display text-[28px] leading-9 font-semibold md:text-[40px] md:leading-[48px] ${
        onDark ? "text-white" : "text-navy-800"
      }`}
    >
      {children}
    </h2>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[16px] border border-[#EAECF0] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover ${className}`}
    >
      {children}
    </div>
  );
}

export function IconChip({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-blue-100 text-blue-600">
      {children}
    </span>
  );
}

export function DisclaimerBlock() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-8 md:px-6">
      <div className="flex items-start gap-3 rounded-[12px] border-l-[3px] border-blue-600 bg-blue-50 p-5 text-sm leading-6 text-slate-600">
        <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8h.01M12 11v5" strokeLinecap="round" />
        </svg>
        <p>
          Chúng tôi <strong className="text-navy-800">không cam kết kết quả visa hoặc admission</strong>.
          Quyết định admission thuộc về trường; quyết định visa thuộc về cơ quan lãnh sự. Chúng tôi
          giúp bạn chuẩn bị một hồ sơ rõ ràng, trung thực và có logic.
        </p>
      </div>
    </div>
  );
}
