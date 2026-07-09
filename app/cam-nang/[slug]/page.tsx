import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DisclaimerBlock } from "@/components/ui";
import { articles, getArticle } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.seoTitle, description: article.description };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const tint: Record<string, string> = {
    "Chọn ngành & trường": "from-blue-100 to-blue-50",
    "Campus France": "from-navy-800 to-navy-600",
    "Tiếng Pháp": "from-[#E7EFFB] to-paper-50",
    "AI/Data Portfolio": "from-navy-900 to-blue-600",
    "Visa Readiness": "from-paper-200 to-paper-50",
    "Cuộc sống ở Pháp": "from-[#F3ECDD] to-paper-50",
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {!article.image && (
          <div className={`h-40 w-full bg-gradient-to-br md:h-52 ${tint[article.category] ?? "from-blue-100 to-paper-50"}`} />
        )}

        {article.image ? (
          <div className="grid md:grid-cols-2 md:items-stretch">
            <div className="flex flex-col justify-center px-4 py-12 md:px-10 md:py-16 lg:pl-16 lg:pr-14 xl:pl-24">
              <p className="text-sm text-slate-400">
                <Link href="/cam-nang" className="hover:text-blue-600">Cẩm nang</Link> · {article.category}
              </p>
              <h1 className="mt-4 font-display text-[32px] leading-[1.2] font-semibold text-navy-800 md:text-[42px] lg:text-[46px]">
                {article.title}
              </h1>
              {article.subtitle && (
                <p className="mt-5 max-w-lg text-[16px] leading-7 text-slate-600">{article.subtitle}</p>
              )}
              <p className="mt-5 text-sm text-slate-400">
                Đọc {article.readMinutes} phút · Cập nhật {article.updated} · AFS
              </p>

              {article.highlights && (
                <div className="mt-9 max-w-lg rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-blue-600">Trong bài phỏng vấn này</p>
                  <ul className="mt-4 space-y-2.5">
                    {article.highlights.map((h) => (
                      <li key={h.href}>
                        <a href={h.href} className="group flex items-start gap-2.5 text-[14.5px] leading-6 text-navy-800">
                          <span className="mt-0.5 text-blue-600 transition-transform group-hover:translate-x-0.5">→</span>
                          <span className="group-hover:text-blue-600">{h.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="relative min-h-[340px] overflow-hidden bg-navy-900 md:min-h-[520px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={article.image} alt={article.title} className="h-full w-full object-cover object-[50%_15%]" />
              {article.author && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/92 via-navy-900/45 to-transparent px-6 pb-6 pt-16 md:px-10 md:pb-8">
                  <p className="font-display text-lg font-semibold text-white md:text-xl">{article.author.name}</p>
                  <p className="mt-1 text-[13.5px] leading-5 text-white/80 md:text-sm">{article.author.role}</p>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {article.image && article.blocks[0]?.type === "p" && (
          <div className="w-full bg-blue-50 pb-10 pt-8 md:pb-14 md:pt-10">
            <div className="mx-auto max-w-[640px] px-4 text-center">
              <p className="text-[18px] leading-8 text-navy-800 md:text-[19px] md:leading-9">{article.blocks[0].text}</p>
            </div>
          </div>
        )}

        <article className="mx-auto w-full max-w-[720px] px-4 py-12 md:py-14">
          {!article.image && (
            <>
              <p className="text-sm text-slate-400">
                <Link href="/cam-nang" className="hover:text-blue-600">Cẩm nang</Link> · {article.category}
              </p>
              <h1 className="mt-3 font-display text-[30px] leading-10 font-semibold text-navy-800 md:text-[38px] md:leading-[48px]">
                {article.title}
              </h1>
              {article.subtitle && (
                <p className="mt-4 text-[16px] leading-7 text-slate-600">{article.subtitle}</p>
              )}
              <p className="mt-3 text-sm text-slate-400">
                Đọc {article.readMinutes} phút · Cập nhật {article.updated} · AFS
              </p>
            </>
          )}

          <div className="mt-8 space-y-6">
            {(article.image && article.blocks[0]?.type === "p" ? article.blocks.slice(1) : article.blocks).map((block, i) => {
              switch (block.type) {
                case "h2":
                  return (
                    <h2 key={i} id={block.id} className="scroll-mt-24 pt-4 font-display text-2xl font-semibold text-navy-800">
                      {block.text}
                    </h2>
                  );
                case "table":
                  return (
                    <div key={i} className="overflow-x-auto rounded-2xl border border-paper-200">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        <thead className="bg-navy-900 text-white">
                          <tr>
                            {block.headers.map((h) => (
                              <th key={h} className="p-4 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, r) => (
                            <tr key={r} className={r % 2 ? "bg-blue-50/50" : ""}>
                              {row.map((cell, c) => (
                                <td key={c} className={`border-t p-4 ${c === 0 ? "font-semibold text-blue-600" : "text-slate-600"}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                case "quote":
                  return (
                    <blockquote key={i} className="border-l-[3px] border-gold-500 pl-5 font-display text-lg italic leading-8 text-navy-800">
                      {block.text}
                    </blockquote>
                  );
                case "ul":
                  return (
                    <ul key={i} className="space-y-2.5 pl-1">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[17px] leading-8 text-slate-600">
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                default:
                  return (
                    <p key={i} className="text-[17px] leading-8 text-slate-600">
                      {block.text}
                    </p>
                  );
              }
            })}
          </div>

          <div className="mt-12 rounded-[16px] bg-blue-50 p-7 text-center">
            <p className="font-medium leading-7 text-navy-800">{article.cta.text}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href={article.cta.href}
                className="inline-flex h-12 items-center rounded-[12px] bg-blue-600 px-8 font-semibold text-white shadow-cta transition-colors hover:bg-blue-500"
              >
                {article.cta.label}
              </Link>
              {article.cta.buttons?.map((b) => (
                <Link
                  key={b.label}
                  href={b.href}
                  className="inline-flex h-12 items-center rounded-[12px] border-[1.5px] border-navy-800 bg-white px-8 font-semibold text-navy-800 transition-colors hover:bg-blue-50"
                >
                  {b.label}
                </Link>
              ))}
            </div>
          </div>
        </article>

        <DisclaimerBlock />

        <section className="mx-auto w-full max-w-[1200px] px-4 pb-16 md:px-6">
          <h2 className="font-display text-2xl font-semibold text-navy-800">Bài viết liên quan</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/cam-nang/${a.slug}`}
                className="rounded-[16px] border border-[#EAECF0] bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="text-xs font-semibold text-blue-600">{a.category}</span>
                <p className="mt-2 font-semibold leading-6 text-navy-800">{a.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
