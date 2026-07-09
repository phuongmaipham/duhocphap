import type { Metadata } from "next";
import { PitchPage } from "@/components/services";
import { hocBong } from "@/lib/services";

export const metadata: Metadata = {
  title: hocBong.metaTitle,
  description: hocBong.metaDescription,
};

export default function HocBongPage() {
  return <PitchPage data={hocBong} />;
}
