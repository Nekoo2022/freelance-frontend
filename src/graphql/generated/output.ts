import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  user: UserModel;
};

export type CreateCategoryChildrenInput = {
  /** Category ID */
  categoryId: Scalars['String']['input'];
  /** Category ID */
  name: Scalars['String']['input'];
  /** Category ID */
  slug: Scalars['String']['input'];
};

export type CreateCategoryInput = {
  /** Category ID */
  name: Scalars['String']['input'];
  /** Category ID */
  slug: Scalars['String']['input'];
};

export type CreateGigInput = {
  /** Category ID */
  categoryId: Scalars['String']['input'];
  /** Delivery time in days */
  deliveryTime: Scalars['Int']['input'];
  /** Gig description */
  description: Scalars['String']['input'];
  /** Gig image URL */
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  /** Gig price */
  price: Scalars['String']['input'];
  /** Gig requirements */
  requirements: Scalars['String']['input'];
  /** Gig title */
  title: Scalars['String']['input'];
};

export type CreateUserInput = {
  /** User email address */
  email: Scalars['String']['input'];
  /** User full name */
  name: Scalars['String']['input'];
  /** User password */
  password: Scalars['String']['input'];
  /** Username */
  username: Scalars['String']['input'];
};

export type FavoriteGigModel = {
  __typename?: 'FavoriteGigModel';
  createdAt: Scalars['DateTime']['output'];
  gig: GigModel;
  gigId: Scalars['String']['output'];
  id: Scalars['String']['output'];
  user: UserModel;
  userId: Scalars['String']['output'];
};

export type GigModel = {
  __typename?: 'GigModel';
  authorId: Scalars['String']['output'];
  categoryId: Scalars['String']['output'];
  completedOrders: Scalars['Float']['output'];
  createdAt: Scalars['DateTime']['output'];
  deliveryTime: Scalars['Float']['output'];
  description: Scalars['String']['output'];
  favoritesCount: Scalars['Float']['output'];
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  isFeatured: Scalars['Boolean']['output'];
  price: Scalars['Float']['output'];
  rating: Scalars['Float']['output'];
  requirements: Scalars['String']['output'];
  status: GigStatus;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  views: Scalars['Float']['output'];
};

export enum GigStatus {
  Archived = 'ARCHIVED',
  Deleted = 'DELETED',
  Draft = 'DRAFT',
  Published = 'PUBLISHED'
}

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  AddToFavorites: Scalars['Boolean']['output'];
  ArchiveGig: Scalars['Boolean']['output'];
  CreateCategory: Scalars['Boolean']['output'];
  CreateCategoryChildren: Scalars['Boolean']['output'];
  CreateGig: Scalars['Boolean']['output'];
  CreateUser: Scalars['Boolean']['output'];
  DeleteGig: Scalars['Boolean']['output'];
  HideGig: Scalars['Boolean']['output'];
  Login: AuthResponse;
  Logout: Scalars['Boolean']['output'];
  PublishGig: Scalars['Boolean']['output'];
  RefreshToken: AuthResponse;
  Register: AuthResponse;
  RemoveFromFavorites: Scalars['Boolean']['output'];
  UpdateGig: Scalars['Boolean']['output'];
};


export type MutationAddToFavoritesArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationArchiveGigArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationCreateCategoryArgs = {
  data: CreateCategoryInput;
};


export type MutationCreateCategoryChildrenArgs = {
  data: CreateCategoryChildrenInput;
};


export type MutationCreateGigArgs = {
  data: CreateGigInput;
};


export type MutationCreateUserArgs = {
  data: CreateUserInput;
};


export type MutationDeleteGigArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationHideGigArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationLoginArgs = {
  data: LoginInput;
};


export type MutationPublishGigArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationRefreshTokenArgs = {
  refreshToken: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  data: CreateUserInput;
};


export type MutationRemoveFromFavoritesArgs = {
  gigId: Scalars['String']['input'];
};


export type MutationUpdateGigArgs = {
  data: UpdateGigInput;
};

export type Query = {
  __typename?: 'Query';
  FindAllGigs: Array<GigModel>;
  FindFavoriteGigs: Array<GigModel>;
  FindGigById: GigModel;
  FindHiddenGigs: Array<GigModel>;
  FindMyGig: Array<GigModel>;
  FindMyProfile: UserModel;
  FindUserByGigId: UserModel;
  GetUsers: Array<UserModel>;
};


export type QueryFindGigByIdArgs = {
  gigId: Scalars['String']['input'];
};


export type QueryFindUserByGigIdArgs = {
  gigId: Scalars['String']['input'];
};

export type UpdateGigInput = {
  /** Delivery time in days */
  deliveryTime?: InputMaybe<Scalars['Int']['input']>;
  /** Gig description */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Gig Id */
  gigId: Scalars['String']['input'];
  /** Gig image URL */
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  /** Gig price */
  price?: InputMaybe<Scalars['String']['input']>;
  /** Gig description */
  requirements?: InputMaybe<Scalars['String']['input']>;
  /** Gig title */
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UserModel = {
  __typename?: 'UserModel';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  balance: Scalars['Float']['output'];
  city?: Maybe<Scalars['String']['output']>;
  completedJobs: Scalars['Float']['output'];
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  emailVerified: Scalars['Boolean']['output'];
  failedLoginAttempts: Scalars['Float']['output'];
  favoriteGigs: Array<FavoriteGigModel>;
  gigs: Array<GigModel>;
  hiddenGigs: Array<GigModel>;
  id: Scalars['String']['output'];
  lastSeenAt?: Maybe<Scalars['DateTime']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  lockUntil?: Maybe<Scalars['DateTime']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  online: Scalars['Boolean']['output'];
  password?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  phoneVerified: Scalars['Boolean']['output'];
  rating: Scalars['Float']['output'];
  role: UserRole;
  status: UserStatus;
  updatedAt: Scalars['DateTime']['output'];
  username: Scalars['String']['output'];
};

export enum UserRole {
  Admin = 'ADMIN',
  Buyer = 'BUYER',
  Moderator = 'MODERATOR',
  Seller = 'SELLER',
  User = 'USER'
}

export enum UserStatus {
  Active = 'ACTIVE',
  Banned = 'BANNED',
  Deleted = 'DELETED',
  Suspended = 'SUSPENDED'
}

export type LoginMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', Login: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string, user: { __typename?: 'UserModel', id: string, email: string, username: string, name?: string | null, avatarUrl?: string | null, role: UserRole, status: UserStatus } } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'Mutation', Logout: boolean };

export type RefreshTokenMutationVariables = Exact<{
  refreshToken: Scalars['String']['input'];
}>;


export type RefreshTokenMutation = { __typename?: 'Mutation', RefreshToken: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string, user: { __typename?: 'UserModel', id: string, email: string, username: string, name?: string | null, avatarUrl?: string | null, role: UserRole, status: UserStatus } } };

export type RegisterMutationVariables = Exact<{
  data: CreateUserInput;
}>;


export type RegisterMutation = { __typename?: 'Mutation', Register: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string, user: { __typename?: 'UserModel', id: string, email: string, username: string, name?: string | null, avatarUrl?: string | null, role: UserRole, status: UserStatus } } };

export type FindMyProfileQueryVariables = Exact<{ [key: string]: never; }>;


export type FindMyProfileQuery = { __typename?: 'Query', FindMyProfile: { __typename?: 'UserModel', id: string, email: string, username: string, name?: string | null, avatarUrl?: string | null, phoneNumber?: string | null, description?: string | null, emailVerified: boolean, phoneVerified: boolean, role: UserRole, status: UserStatus, balance: number, country?: string | null, city?: string | null, locale?: string | null, rating: number, completedJobs: number, online: boolean, lastSeenAt?: any | null, createdAt: any, updatedAt: any, favoriteGigs: Array<{ __typename?: 'FavoriteGigModel', gigId: string }> } };

export type GigFullFragment = { __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string };

export type AddToFavoritesMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type AddToFavoritesMutation = { __typename?: 'Mutation', AddToFavorites: boolean };

export type ArchiveGigMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type ArchiveGigMutation = { __typename?: 'Mutation', ArchiveGig: boolean };

export type CreateGigMutationVariables = Exact<{
  data: CreateGigInput;
}>;


export type CreateGigMutation = { __typename?: 'Mutation', CreateGig: boolean };

export type DeleteGigMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type DeleteGigMutation = { __typename?: 'Mutation', DeleteGig: boolean };

export type HideGigMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type HideGigMutation = { __typename?: 'Mutation', HideGig: boolean };

export type PublishGigMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type PublishGigMutation = { __typename?: 'Mutation', PublishGig: boolean };

export type RemoveFromFavoritesMutationVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type RemoveFromFavoritesMutation = { __typename?: 'Mutation', RemoveFromFavorites: boolean };

export type UpdateGigMutationVariables = Exact<{
  data: UpdateGigInput;
}>;


export type UpdateGigMutation = { __typename?: 'Mutation', UpdateGig: boolean };

export type FindAllGigsQueryVariables = Exact<{ [key: string]: never; }>;


export type FindAllGigsQuery = { __typename?: 'Query', FindAllGigs: Array<{ __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string }> };

export type FindFavoriteGigsQueryVariables = Exact<{ [key: string]: never; }>;


export type FindFavoriteGigsQuery = { __typename?: 'Query', FindFavoriteGigs: Array<{ __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string }> };

export type FindGigByIdQueryVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type FindGigByIdQuery = { __typename?: 'Query', FindGigById: { __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string } };

export type FindHiddenGigsQueryVariables = Exact<{ [key: string]: never; }>;


export type FindHiddenGigsQuery = { __typename?: 'Query', FindHiddenGigs: Array<{ __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string }> };

export type FindMyGigsQueryVariables = Exact<{ [key: string]: never; }>;


export type FindMyGigsQuery = { __typename?: 'Query', FindMyGig: Array<{ __typename?: 'GigModel', id: string, title: string, description: string, price: number, deliveryTime: number, imageUrl?: string | null, status: GigStatus, authorId: string, categoryId: string, rating: number, completedOrders: number, views: number, favoritesCount: number, isFeatured: boolean, createdAt: any, updatedAt: any, requirements: string }> };

export type FindUserByGigIdQueryVariables = Exact<{
  gigId: Scalars['String']['input'];
}>;


export type FindUserByGigIdQuery = { __typename?: 'Query', FindUserByGigId: { __typename?: 'UserModel', id: string, email: string, username: string, name?: string | null, avatarUrl?: string | null, phoneNumber?: string | null, description?: string | null, emailVerified: boolean, phoneVerified: boolean, role: UserRole, status: UserStatus, balance: number, country?: string | null, city?: string | null, locale?: string | null, rating: number, completedJobs: number, online: boolean, lastSeenAt?: any | null, createdAt: any, updatedAt: any } };

export const GigFullFragmentDoc = gql`
    fragment GigFull on GigModel {
  id
  title
  description
  price
  deliveryTime
  imageUrl
  status
  authorId
  categoryId
  rating
  completedOrders
  views
  favoritesCount
  isFeatured
  createdAt
  updatedAt
  requirements
}
    `;
export const LoginDocument = gql`
    mutation Login($data: LoginInput!) {
  Login(data: $data) {
    accessToken
    refreshToken
    user {
      id
      email
      username
      name
      avatarUrl
      role
      status
    }
  }
}
    `;
export type LoginMutationFn = Apollo.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: Apollo.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = Apollo.MutationResult<LoginMutation>;
export type LoginMutationOptions = Apollo.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = gql`
    mutation Logout {
  Logout
}
    `;
export type LogoutMutationFn = Apollo.MutationFunction<LogoutMutation, LogoutMutationVariables>;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: Apollo.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export type LogoutMutationResult = Apollo.MutationResult<LogoutMutation>;
export type LogoutMutationOptions = Apollo.BaseMutationOptions<LogoutMutation, LogoutMutationVariables>;
export const RefreshTokenDocument = gql`
    mutation RefreshToken($refreshToken: String!) {
  RefreshToken(refreshToken: $refreshToken) {
    accessToken
    refreshToken
    user {
      id
      email
      username
      name
      avatarUrl
      role
      status
    }
  }
}
    `;
export type RefreshTokenMutationFn = Apollo.MutationFunction<RefreshTokenMutation, RefreshTokenMutationVariables>;

/**
 * __useRefreshTokenMutation__
 *
 * To run a mutation, you first call `useRefreshTokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshTokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshTokenMutation, { data, loading, error }] = useRefreshTokenMutation({
 *   variables: {
 *      refreshToken: // value for 'refreshToken'
 *   },
 * });
 */
export function useRefreshTokenMutation(baseOptions?: Apollo.MutationHookOptions<RefreshTokenMutation, RefreshTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RefreshTokenMutation, RefreshTokenMutationVariables>(RefreshTokenDocument, options);
      }
export type RefreshTokenMutationHookResult = ReturnType<typeof useRefreshTokenMutation>;
export type RefreshTokenMutationResult = Apollo.MutationResult<RefreshTokenMutation>;
export type RefreshTokenMutationOptions = Apollo.BaseMutationOptions<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const RegisterDocument = gql`
    mutation Register($data: CreateUserInput!) {
  Register(data: $data) {
    accessToken
    refreshToken
    user {
      id
      email
      username
      name
      avatarUrl
      role
      status
    }
  }
}
    `;
export type RegisterMutationFn = Apollo.MutationFunction<RegisterMutation, RegisterMutationVariables>;

/**
 * __useRegisterMutation__
 *
 * To run a mutation, you first call `useRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerMutation, { data, loading, error }] = useRegisterMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useRegisterMutation(baseOptions?: Apollo.MutationHookOptions<RegisterMutation, RegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RegisterMutation, RegisterMutationVariables>(RegisterDocument, options);
      }
export type RegisterMutationHookResult = ReturnType<typeof useRegisterMutation>;
export type RegisterMutationResult = Apollo.MutationResult<RegisterMutation>;
export type RegisterMutationOptions = Apollo.BaseMutationOptions<RegisterMutation, RegisterMutationVariables>;
export const FindMyProfileDocument = gql`
    query FindMyProfile {
  FindMyProfile {
    id
    email
    username
    name
    avatarUrl
    phoneNumber
    description
    emailVerified
    phoneVerified
    role
    status
    balance
    country
    city
    locale
    rating
    completedJobs
    online
    lastSeenAt
    createdAt
    updatedAt
    favoriteGigs {
      gigId
    }
  }
}
    `;

/**
 * __useFindMyProfileQuery__
 *
 * To run a query within a React component, call `useFindMyProfileQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindMyProfileQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindMyProfileQuery({
 *   variables: {
 *   },
 * });
 */
export function useFindMyProfileQuery(baseOptions?: Apollo.QueryHookOptions<FindMyProfileQuery, FindMyProfileQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindMyProfileQuery, FindMyProfileQueryVariables>(FindMyProfileDocument, options);
      }
export function useFindMyProfileLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindMyProfileQuery, FindMyProfileQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindMyProfileQuery, FindMyProfileQueryVariables>(FindMyProfileDocument, options);
        }
// @ts-ignore
export function useFindMyProfileSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindMyProfileQuery, FindMyProfileQueryVariables>): Apollo.UseSuspenseQueryResult<FindMyProfileQuery, FindMyProfileQueryVariables>;
export function useFindMyProfileSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindMyProfileQuery, FindMyProfileQueryVariables>): Apollo.UseSuspenseQueryResult<FindMyProfileQuery | undefined, FindMyProfileQueryVariables>;
export function useFindMyProfileSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindMyProfileQuery, FindMyProfileQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindMyProfileQuery, FindMyProfileQueryVariables>(FindMyProfileDocument, options);
        }
export type FindMyProfileQueryHookResult = ReturnType<typeof useFindMyProfileQuery>;
export type FindMyProfileLazyQueryHookResult = ReturnType<typeof useFindMyProfileLazyQuery>;
export type FindMyProfileSuspenseQueryHookResult = ReturnType<typeof useFindMyProfileSuspenseQuery>;
export type FindMyProfileQueryResult = Apollo.QueryResult<FindMyProfileQuery, FindMyProfileQueryVariables>;
export const AddToFavoritesDocument = gql`
    mutation AddToFavorites($gigId: String!) {
  AddToFavorites(gigId: $gigId)
}
    `;
export type AddToFavoritesMutationFn = Apollo.MutationFunction<AddToFavoritesMutation, AddToFavoritesMutationVariables>;

/**
 * __useAddToFavoritesMutation__
 *
 * To run a mutation, you first call `useAddToFavoritesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddToFavoritesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addToFavoritesMutation, { data, loading, error }] = useAddToFavoritesMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useAddToFavoritesMutation(baseOptions?: Apollo.MutationHookOptions<AddToFavoritesMutation, AddToFavoritesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddToFavoritesMutation, AddToFavoritesMutationVariables>(AddToFavoritesDocument, options);
      }
export type AddToFavoritesMutationHookResult = ReturnType<typeof useAddToFavoritesMutation>;
export type AddToFavoritesMutationResult = Apollo.MutationResult<AddToFavoritesMutation>;
export type AddToFavoritesMutationOptions = Apollo.BaseMutationOptions<AddToFavoritesMutation, AddToFavoritesMutationVariables>;
export const ArchiveGigDocument = gql`
    mutation ArchiveGig($gigId: String!) {
  ArchiveGig(gigId: $gigId)
}
    `;
export type ArchiveGigMutationFn = Apollo.MutationFunction<ArchiveGigMutation, ArchiveGigMutationVariables>;

/**
 * __useArchiveGigMutation__
 *
 * To run a mutation, you first call `useArchiveGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveGigMutation, { data, loading, error }] = useArchiveGigMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useArchiveGigMutation(baseOptions?: Apollo.MutationHookOptions<ArchiveGigMutation, ArchiveGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ArchiveGigMutation, ArchiveGigMutationVariables>(ArchiveGigDocument, options);
      }
export type ArchiveGigMutationHookResult = ReturnType<typeof useArchiveGigMutation>;
export type ArchiveGigMutationResult = Apollo.MutationResult<ArchiveGigMutation>;
export type ArchiveGigMutationOptions = Apollo.BaseMutationOptions<ArchiveGigMutation, ArchiveGigMutationVariables>;
export const CreateGigDocument = gql`
    mutation CreateGig($data: CreateGigInput!) {
  CreateGig(data: $data)
}
    `;
export type CreateGigMutationFn = Apollo.MutationFunction<CreateGigMutation, CreateGigMutationVariables>;

/**
 * __useCreateGigMutation__
 *
 * To run a mutation, you first call `useCreateGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createGigMutation, { data, loading, error }] = useCreateGigMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useCreateGigMutation(baseOptions?: Apollo.MutationHookOptions<CreateGigMutation, CreateGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateGigMutation, CreateGigMutationVariables>(CreateGigDocument, options);
      }
export type CreateGigMutationHookResult = ReturnType<typeof useCreateGigMutation>;
export type CreateGigMutationResult = Apollo.MutationResult<CreateGigMutation>;
export type CreateGigMutationOptions = Apollo.BaseMutationOptions<CreateGigMutation, CreateGigMutationVariables>;
export const DeleteGigDocument = gql`
    mutation DeleteGig($gigId: String!) {
  DeleteGig(gigId: $gigId)
}
    `;
export type DeleteGigMutationFn = Apollo.MutationFunction<DeleteGigMutation, DeleteGigMutationVariables>;

/**
 * __useDeleteGigMutation__
 *
 * To run a mutation, you first call `useDeleteGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteGigMutation, { data, loading, error }] = useDeleteGigMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useDeleteGigMutation(baseOptions?: Apollo.MutationHookOptions<DeleteGigMutation, DeleteGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteGigMutation, DeleteGigMutationVariables>(DeleteGigDocument, options);
      }
export type DeleteGigMutationHookResult = ReturnType<typeof useDeleteGigMutation>;
export type DeleteGigMutationResult = Apollo.MutationResult<DeleteGigMutation>;
export type DeleteGigMutationOptions = Apollo.BaseMutationOptions<DeleteGigMutation, DeleteGigMutationVariables>;
export const HideGigDocument = gql`
    mutation HideGig($gigId: String!) {
  HideGig(gigId: $gigId)
}
    `;
export type HideGigMutationFn = Apollo.MutationFunction<HideGigMutation, HideGigMutationVariables>;

/**
 * __useHideGigMutation__
 *
 * To run a mutation, you first call `useHideGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useHideGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [hideGigMutation, { data, loading, error }] = useHideGigMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useHideGigMutation(baseOptions?: Apollo.MutationHookOptions<HideGigMutation, HideGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<HideGigMutation, HideGigMutationVariables>(HideGigDocument, options);
      }
export type HideGigMutationHookResult = ReturnType<typeof useHideGigMutation>;
export type HideGigMutationResult = Apollo.MutationResult<HideGigMutation>;
export type HideGigMutationOptions = Apollo.BaseMutationOptions<HideGigMutation, HideGigMutationVariables>;
export const PublishGigDocument = gql`
    mutation PublishGig($gigId: String!) {
  PublishGig(gigId: $gigId)
}
    `;
export type PublishGigMutationFn = Apollo.MutationFunction<PublishGigMutation, PublishGigMutationVariables>;

/**
 * __usePublishGigMutation__
 *
 * To run a mutation, you first call `usePublishGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `usePublishGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [publishGigMutation, { data, loading, error }] = usePublishGigMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function usePublishGigMutation(baseOptions?: Apollo.MutationHookOptions<PublishGigMutation, PublishGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<PublishGigMutation, PublishGigMutationVariables>(PublishGigDocument, options);
      }
export type PublishGigMutationHookResult = ReturnType<typeof usePublishGigMutation>;
export type PublishGigMutationResult = Apollo.MutationResult<PublishGigMutation>;
export type PublishGigMutationOptions = Apollo.BaseMutationOptions<PublishGigMutation, PublishGigMutationVariables>;
export const RemoveFromFavoritesDocument = gql`
    mutation RemoveFromFavorites($gigId: String!) {
  RemoveFromFavorites(gigId: $gigId)
}
    `;
export type RemoveFromFavoritesMutationFn = Apollo.MutationFunction<RemoveFromFavoritesMutation, RemoveFromFavoritesMutationVariables>;

/**
 * __useRemoveFromFavoritesMutation__
 *
 * To run a mutation, you first call `useRemoveFromFavoritesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemoveFromFavoritesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removeFromFavoritesMutation, { data, loading, error }] = useRemoveFromFavoritesMutation({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useRemoveFromFavoritesMutation(baseOptions?: Apollo.MutationHookOptions<RemoveFromFavoritesMutation, RemoveFromFavoritesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RemoveFromFavoritesMutation, RemoveFromFavoritesMutationVariables>(RemoveFromFavoritesDocument, options);
      }
export type RemoveFromFavoritesMutationHookResult = ReturnType<typeof useRemoveFromFavoritesMutation>;
export type RemoveFromFavoritesMutationResult = Apollo.MutationResult<RemoveFromFavoritesMutation>;
export type RemoveFromFavoritesMutationOptions = Apollo.BaseMutationOptions<RemoveFromFavoritesMutation, RemoveFromFavoritesMutationVariables>;
export const UpdateGigDocument = gql`
    mutation UpdateGig($data: UpdateGigInput!) {
  UpdateGig(data: $data)
}
    `;
export type UpdateGigMutationFn = Apollo.MutationFunction<UpdateGigMutation, UpdateGigMutationVariables>;

/**
 * __useUpdateGigMutation__
 *
 * To run a mutation, you first call `useUpdateGigMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateGigMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateGigMutation, { data, loading, error }] = useUpdateGigMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useUpdateGigMutation(baseOptions?: Apollo.MutationHookOptions<UpdateGigMutation, UpdateGigMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateGigMutation, UpdateGigMutationVariables>(UpdateGigDocument, options);
      }
export type UpdateGigMutationHookResult = ReturnType<typeof useUpdateGigMutation>;
export type UpdateGigMutationResult = Apollo.MutationResult<UpdateGigMutation>;
export type UpdateGigMutationOptions = Apollo.BaseMutationOptions<UpdateGigMutation, UpdateGigMutationVariables>;
export const FindAllGigsDocument = gql`
    query FindAllGigs {
  FindAllGigs {
    ...GigFull
  }
}
    ${GigFullFragmentDoc}`;

/**
 * __useFindAllGigsQuery__
 *
 * To run a query within a React component, call `useFindAllGigsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindAllGigsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindAllGigsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFindAllGigsQuery(baseOptions?: Apollo.QueryHookOptions<FindAllGigsQuery, FindAllGigsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindAllGigsQuery, FindAllGigsQueryVariables>(FindAllGigsDocument, options);
      }
export function useFindAllGigsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindAllGigsQuery, FindAllGigsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindAllGigsQuery, FindAllGigsQueryVariables>(FindAllGigsDocument, options);
        }
// @ts-ignore
export function useFindAllGigsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindAllGigsQuery, FindAllGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindAllGigsQuery, FindAllGigsQueryVariables>;
export function useFindAllGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindAllGigsQuery, FindAllGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindAllGigsQuery | undefined, FindAllGigsQueryVariables>;
export function useFindAllGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindAllGigsQuery, FindAllGigsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindAllGigsQuery, FindAllGigsQueryVariables>(FindAllGigsDocument, options);
        }
export type FindAllGigsQueryHookResult = ReturnType<typeof useFindAllGigsQuery>;
export type FindAllGigsLazyQueryHookResult = ReturnType<typeof useFindAllGigsLazyQuery>;
export type FindAllGigsSuspenseQueryHookResult = ReturnType<typeof useFindAllGigsSuspenseQuery>;
export type FindAllGigsQueryResult = Apollo.QueryResult<FindAllGigsQuery, FindAllGigsQueryVariables>;
export const FindFavoriteGigsDocument = gql`
    query FindFavoriteGigs {
  FindFavoriteGigs {
    ...GigFull
  }
}
    ${GigFullFragmentDoc}`;

/**
 * __useFindFavoriteGigsQuery__
 *
 * To run a query within a React component, call `useFindFavoriteGigsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindFavoriteGigsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindFavoriteGigsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFindFavoriteGigsQuery(baseOptions?: Apollo.QueryHookOptions<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>(FindFavoriteGigsDocument, options);
      }
export function useFindFavoriteGigsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>(FindFavoriteGigsDocument, options);
        }
// @ts-ignore
export function useFindFavoriteGigsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>;
export function useFindFavoriteGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindFavoriteGigsQuery | undefined, FindFavoriteGigsQueryVariables>;
export function useFindFavoriteGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>(FindFavoriteGigsDocument, options);
        }
export type FindFavoriteGigsQueryHookResult = ReturnType<typeof useFindFavoriteGigsQuery>;
export type FindFavoriteGigsLazyQueryHookResult = ReturnType<typeof useFindFavoriteGigsLazyQuery>;
export type FindFavoriteGigsSuspenseQueryHookResult = ReturnType<typeof useFindFavoriteGigsSuspenseQuery>;
export type FindFavoriteGigsQueryResult = Apollo.QueryResult<FindFavoriteGigsQuery, FindFavoriteGigsQueryVariables>;
export const FindGigByIdDocument = gql`
    query FindGigById($gigId: String!) {
  FindGigById(gigId: $gigId) {
    ...GigFull
  }
}
    ${GigFullFragmentDoc}`;

/**
 * __useFindGigByIdQuery__
 *
 * To run a query within a React component, call `useFindGigByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindGigByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindGigByIdQuery({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useFindGigByIdQuery(baseOptions: Apollo.QueryHookOptions<FindGigByIdQuery, FindGigByIdQueryVariables> & ({ variables: FindGigByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindGigByIdQuery, FindGigByIdQueryVariables>(FindGigByIdDocument, options);
      }
export function useFindGigByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindGigByIdQuery, FindGigByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindGigByIdQuery, FindGigByIdQueryVariables>(FindGigByIdDocument, options);
        }
// @ts-ignore
export function useFindGigByIdSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindGigByIdQuery, FindGigByIdQueryVariables>): Apollo.UseSuspenseQueryResult<FindGigByIdQuery, FindGigByIdQueryVariables>;
export function useFindGigByIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindGigByIdQuery, FindGigByIdQueryVariables>): Apollo.UseSuspenseQueryResult<FindGigByIdQuery | undefined, FindGigByIdQueryVariables>;
export function useFindGigByIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindGigByIdQuery, FindGigByIdQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindGigByIdQuery, FindGigByIdQueryVariables>(FindGigByIdDocument, options);
        }
export type FindGigByIdQueryHookResult = ReturnType<typeof useFindGigByIdQuery>;
export type FindGigByIdLazyQueryHookResult = ReturnType<typeof useFindGigByIdLazyQuery>;
export type FindGigByIdSuspenseQueryHookResult = ReturnType<typeof useFindGigByIdSuspenseQuery>;
export type FindGigByIdQueryResult = Apollo.QueryResult<FindGigByIdQuery, FindGigByIdQueryVariables>;
export const FindHiddenGigsDocument = gql`
    query FindHiddenGigs {
  FindHiddenGigs {
    ...GigFull
  }
}
    ${GigFullFragmentDoc}`;

/**
 * __useFindHiddenGigsQuery__
 *
 * To run a query within a React component, call `useFindHiddenGigsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindHiddenGigsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindHiddenGigsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFindHiddenGigsQuery(baseOptions?: Apollo.QueryHookOptions<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>(FindHiddenGigsDocument, options);
      }
export function useFindHiddenGigsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>(FindHiddenGigsDocument, options);
        }
// @ts-ignore
export function useFindHiddenGigsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>;
export function useFindHiddenGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindHiddenGigsQuery | undefined, FindHiddenGigsQueryVariables>;
export function useFindHiddenGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>(FindHiddenGigsDocument, options);
        }
export type FindHiddenGigsQueryHookResult = ReturnType<typeof useFindHiddenGigsQuery>;
export type FindHiddenGigsLazyQueryHookResult = ReturnType<typeof useFindHiddenGigsLazyQuery>;
export type FindHiddenGigsSuspenseQueryHookResult = ReturnType<typeof useFindHiddenGigsSuspenseQuery>;
export type FindHiddenGigsQueryResult = Apollo.QueryResult<FindHiddenGigsQuery, FindHiddenGigsQueryVariables>;
export const FindMyGigsDocument = gql`
    query FindMyGigs {
  FindMyGig {
    ...GigFull
  }
}
    ${GigFullFragmentDoc}`;

/**
 * __useFindMyGigsQuery__
 *
 * To run a query within a React component, call `useFindMyGigsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindMyGigsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindMyGigsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFindMyGigsQuery(baseOptions?: Apollo.QueryHookOptions<FindMyGigsQuery, FindMyGigsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindMyGigsQuery, FindMyGigsQueryVariables>(FindMyGigsDocument, options);
      }
export function useFindMyGigsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindMyGigsQuery, FindMyGigsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindMyGigsQuery, FindMyGigsQueryVariables>(FindMyGigsDocument, options);
        }
// @ts-ignore
export function useFindMyGigsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindMyGigsQuery, FindMyGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindMyGigsQuery, FindMyGigsQueryVariables>;
export function useFindMyGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindMyGigsQuery, FindMyGigsQueryVariables>): Apollo.UseSuspenseQueryResult<FindMyGigsQuery | undefined, FindMyGigsQueryVariables>;
export function useFindMyGigsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindMyGigsQuery, FindMyGigsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindMyGigsQuery, FindMyGigsQueryVariables>(FindMyGigsDocument, options);
        }
export type FindMyGigsQueryHookResult = ReturnType<typeof useFindMyGigsQuery>;
export type FindMyGigsLazyQueryHookResult = ReturnType<typeof useFindMyGigsLazyQuery>;
export type FindMyGigsSuspenseQueryHookResult = ReturnType<typeof useFindMyGigsSuspenseQuery>;
export type FindMyGigsQueryResult = Apollo.QueryResult<FindMyGigsQuery, FindMyGigsQueryVariables>;
export const FindUserByGigIdDocument = gql`
    query FindUserByGigId($gigId: String!) {
  FindUserByGigId(gigId: $gigId) {
    id
    email
    username
    name
    avatarUrl
    phoneNumber
    description
    emailVerified
    phoneVerified
    role
    status
    balance
    country
    city
    locale
    rating
    completedJobs
    online
    lastSeenAt
    createdAt
    updatedAt
  }
}
    `;

/**
 * __useFindUserByGigIdQuery__
 *
 * To run a query within a React component, call `useFindUserByGigIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useFindUserByGigIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFindUserByGigIdQuery({
 *   variables: {
 *      gigId: // value for 'gigId'
 *   },
 * });
 */
export function useFindUserByGigIdQuery(baseOptions: Apollo.QueryHookOptions<FindUserByGigIdQuery, FindUserByGigIdQueryVariables> & ({ variables: FindUserByGigIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>(FindUserByGigIdDocument, options);
      }
export function useFindUserByGigIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>(FindUserByGigIdDocument, options);
        }
// @ts-ignore
export function useFindUserByGigIdSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>): Apollo.UseSuspenseQueryResult<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>;
export function useFindUserByGigIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>): Apollo.UseSuspenseQueryResult<FindUserByGigIdQuery | undefined, FindUserByGigIdQueryVariables>;
export function useFindUserByGigIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>(FindUserByGigIdDocument, options);
        }
export type FindUserByGigIdQueryHookResult = ReturnType<typeof useFindUserByGigIdQuery>;
export type FindUserByGigIdLazyQueryHookResult = ReturnType<typeof useFindUserByGigIdLazyQuery>;
export type FindUserByGigIdSuspenseQueryHookResult = ReturnType<typeof useFindUserByGigIdSuspenseQuery>;
export type FindUserByGigIdQueryResult = Apollo.QueryResult<FindUserByGigIdQuery, FindUserByGigIdQueryVariables>;