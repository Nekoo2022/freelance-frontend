"use client";

import { useRouter } from "next/navigation";
import { GigFullRight } from "./GigFullRight";
import { GigFullContent } from "./GigFullContent";
import { useGigFull } from "../../hooks/useGigFull";
import { GigFullLayout } from "./GigFullLayout";
import { GigNotFound } from "./GigNotFound";

type GigFullProps = {
  id: string;
};

export function GigFull({ id }: GigFullProps) {
  const router = useRouter();
  const { gig, user, isFavorite, formattedDate, findGigLoading } = useGigFull(id);

  if (findGigLoading) {
    return <p>Загрузка</p>;
  }

  if (!gig) {
    return <GigNotFound onBack={() => router.back()} />;
  }

  return (
    <GigFullLayout onBack={() => router.back()}>
      <GigFullContent gig={gig} formattedDate={formattedDate} />
      <GigFullRight gig={gig} formattedDate={formattedDate} isFavorite={isFavorite} userId={user?.id} />
    </GigFullLayout>
  );
}
