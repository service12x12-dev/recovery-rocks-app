import * as Types from '../../types/__generated__/graphql';

export type GetCardByIdQueryVariables = Types.Exact<{
  id: Types.Scalars['Int']['input'];
}>;


export type GetCardByIdQuery = { Card?: { __typename: 'Card', id: number, title: string, body: string, backgroundColor: string, textColor: string, borderColor: string } | null };
