import * as Types from '../../types/__generated__/graphql';

export type GetInsightQueryVariables = Types.Exact<{
  topicId: Types.Scalars['Int']['input'];
  quoteId: Types.Scalars['Int']['input'];
}>;


export type GetInsightQuery = { Topic?: { __typename: 'Topic', id: number, body: string } | null, Quote?: { __typename: 'Quote', id: number, source: string, body: string } | null };
