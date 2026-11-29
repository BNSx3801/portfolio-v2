import type { Metadata } from "next";
import { ProofOfWorkPage } from "@/components/ProofOfWork";
import { proofTitle } from "@/lib/site";

export const metadata: Metadata = { title: proofTitle("design") };

export default function Page() {
  return <ProofOfWorkPage slug="design" />;
}
