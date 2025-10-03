import * as Types from '../../types/__generated__/graphql';

export type GetFavoriteCitiesQueryVariables = Types.Exact<{
  favoriteIds?: Types.InputMaybe<Array<Types.InputMaybe<Types.Scalars['String']['input']>> | Types.InputMaybe<Types.Scalars['String']['input']>>;
}>;


export type GetFavoriteCitiesQuery = { Cities?: { __typename: 'Cities', docs: Array<{ __typename: 'City', id: number, name: string }> } | null };

export type GetCitiesByNameQueryVariables = Types.Exact<{
  name?: Types.InputMaybe<Types.Scalars['String']['input']>;
  excludeIds?: Types.InputMaybe<Array<Types.InputMaybe<Types.Scalars['String']['input']>> | Types.InputMaybe<Types.Scalars['String']['input']>>;
}>;


export type GetCitiesByNameQuery = { Cities?: { __typename: 'Cities', docs: Array<{ __typename: 'City', id: number, name: string }> } | null };
