"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const companyLinks = [
  { href: "/ve-chung-toi", label: "Về chúng tôi", text: "Câu chuyện và phương pháp làm việc" },
  { href: "/doi-ngu", label: "Đội ngũ", text: "Chuyên gia và mentor theo ngành" },
  { href: "/faq", label: "Câu hỏi thường gặp", text: "Những điều cần biết trước khi bắt đầu" },
];

const careerLinks = [
  { href: "/ai-data-portfolio", label: "Xây Portfolio", text: "Xây project data/AI thực tế cho hồ sơ" },
  { href: "/training-tim-viec-thuc-tap", label: "Tìm internship / việc làm tại Pháp", text: "Hồ sơ, chiến lược ứng tuyển và luyện phỏng vấn" },
];

const mainNavLinks = [
  { href: "/chuong-trinh", label: "Mentor Du học" },
  { href: "/tieng-phap", label: "Học tiếng Pháp" },
  { href: "/cam-nang", label: "Cẩm nang" },
];

function Chevron() {
  return (
    <svg className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DesktopDropdown({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string; text: string }[];
}) {
  return (
    <div className="group relative flex h-full items-center">
      <button className="flex h-full items-center gap-1.5 border-b-[3px] border-transparent pt-[3px] text-[15px] font-semibold text-navy-800 transition-colors hover:border-blue-600 hover:text-blue-600">
        {label}
        <Chevron />
      </button>
      <div className="invisible absolute left-1/2 top-[68px] w-[330px] -translate-x-1/2 translate-y-2 rounded-2xl border border-[#EAECF0] bg-white p-2 opacity-0 shadow-card-hover transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="block rounded-xl px-4 py-3 hover:bg-blue-50">
            <span className="block text-sm font-semibold text-navy-800">{link.label}</span>
            <span className="mt-0.5 block text-xs leading-5 text-slate-500">{link.text}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAECF0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-3 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 font-display text-xl font-semibold text-navy-900">
          <Image src="/afs-logo.png" alt="Avenir France Scholar" width={48} height={48} className="h-12 w-12 object-contain" priority />
          <span>AFS</span>
        </Link>

        <nav className="hidden h-full items-center gap-7 lg:flex">
          <Link href="/" className="flex h-full items-center border-b-[3px] border-transparent pt-[3px] text-[15px] font-semibold text-navy-800 hover:border-blue-600 hover:text-blue-600">
            Trang chủ
          </Link>
          <DesktopDropdown label="Về AFS" links={companyLinks} />
          <Link href={mainNavLinks[0].href} className="flex h-full items-center border-b-[3px] border-transparent pt-[3px] text-[15px] font-semibold text-navy-800 hover:border-blue-600 hover:text-blue-600">
            {mainNavLinks[0].label}
          </Link>
          <DesktopDropdown label="Mentor Career" links={careerLinks} />
          {mainNavLinks.slice(1).map((link) => (
            <Link key={link.href} href={link.href} className="flex h-full items-center border-b-[3px] border-transparent pt-[3px] text-[15px] font-semibold text-navy-800 hover:border-blue-600 hover:text-blue-600">
              {link.label}
            </Link>
          ))}
          <Link href="/dat-lich" className="rounded-full bg-blue-600 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-blue-500">
            Liên hệ
          </Link>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <Link href="/dat-lich" className="whitespace-nowrap rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            Liên hệ
          </Link>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-[12px] text-navy-800">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-[#EAECF0] bg-white px-4 pb-6 lg:hidden">
          <Link href="/" onClick={() => setOpen(false)} className="block border-b border-[#F2F4F7] py-4 font-semibold text-navy-800">Trang chủ</Link>
          <details className="group border-b border-[#F2F4F7]">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold text-navy-800">Về AFS <span className="text-blue-600 group-open:rotate-180">⌄</span></summary>
            <div className="pb-3">
              {companyLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-blue-50">{link.label}</Link>)}
            </div>
          </details>
          <Link href={mainNavLinks[0].href} onClick={() => setOpen(false)} className="block border-b border-[#F2F4F7] py-4 font-semibold text-navy-800">{mainNavLinks[0].label}</Link>
          <details className="group border-b border-[#F2F4F7]">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold text-navy-800">Mentor Career <span className="text-blue-600 group-open:rotate-180">⌄</span></summary>
            <div className="pb-3">
              {careerLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-blue-50">{link.label}</Link>)}
            </div>
          </details>
          {mainNavLinks.slice(1).map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-[#F2F4F7] py-4 font-semibold text-navy-800">{link.label}</Link>
          ))}
          <Link href="/kiem-tra-ho-so" onClick={() => setOpen(false)} className="mt-5 flex h-12 items-center justify-center rounded-[12px] border border-navy-800 font-semibold text-navy-800">
            Kiểm tra hồ sơ miễn phí
          </Link>
        </nav>
      )}
    </header>
  );
}
