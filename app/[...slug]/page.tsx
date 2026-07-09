import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui";

export default function ComingSoonPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-blue-50 px-4 py-24">
        <div className="max-w-lg text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">Sắp ra mắt</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-navy-800 md:text-4xl">
            Trang này đang được xây dựng
          </h1>
          <p className="mt-4 text-slate-600">
            Trong lúc chờ, hãy bắt đầu bằng bài kiểm tra hồ sơ 3 phút — miễn phí.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button href="/kiem-tra-ho-so">Kiểm tra hồ sơ miễn phí</Button>
            <Link href="/" className="text-sm font-medium text-blue-600 hover:text-blue-500">
              ← Về trang chủ
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
