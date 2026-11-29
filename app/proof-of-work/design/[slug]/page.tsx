import type { Metadata } from "next";
import { ProofArticlePage } from "@/components/ProofArticle";
import { proofArticle, proofArticleParams } from "@/lib/site";

export function generateStaticParams() {
  return proofArticleParams("design");
}

export async function generateMetadata({ params }: PageProps<"/proof-of-work/design/[slug]">): Promise<Metadata> {
  const item = proofArticle("design", (await params).slug);
  return { title: item ? `${item.title} · Bal Narayan Singh (BNS)` : undefined };
}

export default async function Page({ params }: PageProps<"/proof-of-work/design/[slug]">) {
  return <ProofArticlePage section="design" slug={(await params).slug} />;
}
