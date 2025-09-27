import * as Types from '../../types/__generated__/graphql';

export type GetCitiesByNameQueryVariables = Types.Exact<{
  name?: Types.InputMaybe<Types.Scalars['String']['input']>;
}>;


export type GetCitiesByNameQuery = { Search?: { __typename: 'Cities', docs: Array<{ __typename: 'City', id: number, name: string }> } | null };
