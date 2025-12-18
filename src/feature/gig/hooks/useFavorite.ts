import {
  FindGigByIdDocument,
  FindGigByIdQuery,
  useAddToFavoritesMutation,
  useRemoveFromFavoritesMutation,
} from "@/src/graphql/generated/output";
import { gql } from "@apollo/client";

export function useFavorite(gigId: string, userId?: string) {
  const [addToFavorites, { loading: addLoading }] = useAddToFavoritesMutation({});
  const [removeFavorite, { loading: removeLoading }] = useRemoveFromFavoritesMutation();
  const isLoading = addLoading || removeLoading;

  function onAddFavorite() {
    addToFavorites({
      variables: { gigId },

      optimisticResponse: {
        AddToFavorites: true,
      },

      update(cache) {
        if (!userId) return;
        /** 1. Увеличиваем favoritesCount у гигa */
        const data = cache.readQuery<FindGigByIdQuery>({
          query: FindGigByIdDocument,
          variables: { gigId },
        });

        if (!data?.FindGigById) return;

        cache.writeQuery<FindGigByIdQuery>({
          query: FindGigByIdDocument,
          variables: { gigId },
          data: {
            FindGigById: {
              ...data.FindGigById,
              favoritesCount: data.FindGigById.favoritesCount + 1,
            },
          },
        });

        /** 2. Добавляем gigId в user.favoriteGigs */
        cache.modify({
          id: cache.identify({ __typename: "User", id: userId }),
          fields: {
            favoriteGigs(existingRefs = [], { readField }) {
              const alreadyExist = existingRefs.some((ref: any) => readField("gigId", ref) === gigId);

              if (alreadyExist) return existingRefs;

              const newRef = cache.writeFragment({
                data: {
                  __typename: "FavoriteGig",
                  gigId,
                },
                fragment: gql`
                  fragment NewFavoriteGig on FavoriteGig {
                    gigId
                  }
                `,
              });
              return [...existingRefs, newRef];
            },
          },
        });
      },
    });
  }

  function onRemoveFavorite() {
    if (!userId) return;
    removeFavorite({
      variables: { gigId },

      optimisticResponse: {
        RemoveFromFavorites: true,
      },

      update(cache) {
        /** 1. Уменьшаем favoritesCount у гигa */
        const data = cache.readQuery<FindGigByIdQuery>({
          query: FindGigByIdDocument,
          variables: { gigId },
        });

        if (!data?.FindGigById) return;

        // Обновляем favoritesCount
        cache.writeQuery<FindGigByIdQuery>({
          query: FindGigByIdDocument,
          variables: { gigId },
          data: {
            FindGigById: {
              ...data.FindGigById,
              favoritesCount: data.FindGigById.favoritesCount - 1,
            },
          },
        });

        /** 2. Удаляем gigId в user.favoriteGigs */
        cache.modify({
          id: cache.identify({ __typename: "User", id: userId }),
          fields: {
            favoriteGigs(existingRefs = [], { readField }) {
              return existingRefs.filter((ref: any) => readField("gigId", ref) !== gigId);
            },
          },
        });
      },
    });
  }

  return { loading: isLoading, add: onAddFavorite, remove: onRemoveFavorite };
}
