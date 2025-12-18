import { GigFull } from "@/src/feature/gig/components/full/GigFull";

export default async function GigEditPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;

  return <GigFull id={id} />;
}
