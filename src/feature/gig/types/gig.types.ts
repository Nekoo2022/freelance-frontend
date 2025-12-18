import { FindGigByIdQuery, FindMyProfileQuery, FindUserByGigIdQuery } from "@/src/graphql/generated/output";

export type GigType = FindGigByIdQuery["FindGigById"];
export type UserTypeWithFavoriteGigs = FindMyProfileQuery["FindMyProfile"];
export type BasedUserType = FindUserByGigIdQuery["FindUserByGigId"];
