"use client";

import { useFindMyGigsQuery } from "@/src/graphql/generated/output";
import { GigCardSkeleton } from "./GigCardSkeleton";
import { GigListEmpty } from "./GigListEmpty";
import { GigListLayout } from "./GigListLayout";
import { GigListTabs } from "./GigListTabs";

export function GigList() {
  const { data, loading } = useFindMyGigsQuery();
  const gigs = data?.FindMyGig || [];

  if (loading) {
    return (
      <GigListLayout>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <GigCardSkeleton key={index} />
          ))}
        </div>
      </GigListLayout>
    );
  }

  if (gigs.length === 0) {
    return <GigListEmpty />;
  }

  return (
    <GigListLayout>
      <GigListTabs gigs={gigs} />
    </GigListLayout>
  );
}
