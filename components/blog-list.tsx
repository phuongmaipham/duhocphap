"use client";

import Link from "next/link";
import { useState } from "react";
import { articles, categories } from "@/lib/articles";

const tint: Record<string, string> = {
  "Chọn ngành & trường": "from-blue-100 to-blue-50",
  "Campus France": "from-navy-800 to-navy-600",
  "Tiếng Pháp": "from-[#E7EFFB] to-paper-50",
  "AI/Data Portfolio": "from-navy-900 to-blue-600",
  "Visa Readiness": "from-paper-200 to-paper-50",
  "Cuộc sống ở Pháp": "from-[#F3ECDD] to-paper-50",
};

export function BlogList() {
  const [active, setActive] = useState<string>("Tất cả");
  const shown = active === "Tất cả" ? articles : articles.filter((a) => a.category === active);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === c
                ? "bg-blue-600 text-white"
                : "border border-[#D0D5DD] text-slate-600 hover:border-blue-500 hover:text-navy-800"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <Link
            key={a.slug}
            href={`/cam-nang/${a.slug}`}
            className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#EAECF0] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <div className={`h-32 bg-gradient-to-br ${tint[a.category] ?? "from-blue-100 to-paper-50"}`} />
            <div className="flex flex-1 flex-col p-5">
              <span className="self-start rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                {a.category}
              </span>
              <h2 className="mt-3 text-[17px] font-semibold leading-6 text-navy-800">{a.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{a.description}</p>
              <p className="mt-4 text-xs text-slate-400">
                Đọc {a.readMinutes} phút · Cập nhật {a.updated}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
