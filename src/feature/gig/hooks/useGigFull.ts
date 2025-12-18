import { useFindGigByIdQuery, useFindMyProfileQuery } from "@/src/graphql/generated/output";

export function useGigFull(gigId: string) {
  const { data: gigData, loading: findGigLoading } = useFindGigByIdQuery({ variables: { gigId } });
  const gig = gigData?.FindGigById;

  const { data: userData } = useFindMyProfileQuery();
  const user = userData?.FindMyProfile;

  const favoriteGigIds = user?.favoriteGigs?.map((v) => v?.gigId);
  const isFavorite = gig?.id ? favoriteGigIds?.includes(gig.id) ?? false : false;

  console.log(isFavorite);

  const formattedDate = gig?.createdAt
    ? new Date(gig.createdAt).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return { gig, user, isFavorite, formattedDate, findGigLoading };
}
