import * as Types from '../../types/__generated__/graphql';

export type GetQuoteByDaysReachedQueryVariables = Types.Exact<{
  daysReached: Types.Scalars['Float']['input'];
}>;


export type GetQuoteByDaysReachedQuery = { Quotes?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string }> } | null };

export type GetQuoteByAnnualDateQueryVariables = Types.Exact<{
  day: Types.Scalars['Float']['input'];
  month: Types.Scalars['Float']['input'];
}>;


export type GetQuoteByAnnualDateQuery = { Quotes?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string }> } | null };

export type GetFallbackQuoteQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type GetFallbackQuoteQuery = { FallbackPublication?: { __typename: 'FallbackPublication', quote?: { __typename: 'Quote', id: number, body: string } | null } | null };
