import * as Types from '../../types/__generated__/graphql';

export type GetGroupsByCityIdQueryVariables = Types.Exact<{
  cityId: Types.Scalars['Int']['input'];
}>;


export type GetGroupsByCityIdQuery = { City?: { __typename: 'City', id: number, name: string, phoneNumber: string, phoneNumberDescription: string } | null };
