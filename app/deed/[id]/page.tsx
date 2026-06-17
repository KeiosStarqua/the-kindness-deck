import { notFound } from "next/navigation";
import { MinimalHeader } from "@/components/layout/MinimalHeader";
import { DeedCard } from "@/components/deed/DeedCard";
import { DeedCardActions } from "@/components/deed/DeedCardActions";
import { getAllDeedIds, getDeedById } from "@/lib/data/deeds";

type DeedPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getAllDeedIds().map((id) => ({ id }));
}

export default async function DeedPage({ params }: DeedPageProps) {
  const { id } = await params;
  const deed = getDeedById(id);

  if (!deed) {
    notFound();
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-x-hidden bg-organic-blue">
      <MinimalHeader />
      <main className="w-full max-w-md px-gutter py-xxl flex-1 flex flex-col items-center justify-center z-20 relative">
        <DeedCard deed={deed} />
        <DeedCardActions />
      </main>
    </div>
  );
}