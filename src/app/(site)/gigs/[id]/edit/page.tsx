import { GigEdit } from "@/src/feature/gig/components/edit/GigEdit";
import { FindGigByIdDocument } from "@/src/graphql/generated/output";
import client from "@/src/shared/libs/apollo-client";

export default async function GigEditPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;

  const { data } = await client.query({
    query: FindGigByIdDocument,
    variables: { gigId: id },
    fetchPolicy: "network-only",
  });

  const gig = data?.FindGigById;

  return <GigEdit gig={gig} />;
}
