import type { Metadata } from "next";
import { PitchPage } from "@/components/services";
import { applyPhap } from "@/lib/services";

export const metadata: Metadata = {
  title: applyPhap.metaTitle,
  description: applyPhap.metaDescription,
};

export default function ApplyPhapPage() {
  return <PitchPage data={applyPhap} />;
}
