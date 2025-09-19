import * as Types from '../../types/__generated__/graphql';

export type GetQuotesOfTheDayQueryVariables = Types.Exact<{
  daysReached: Types.Scalars['Float']['input'];
  day: Types.Scalars['Float']['input'];
  month: Types.Scalars['Float']['input'];
}>;


export type GetQuotesOfTheDayQuery = { ByDaysReached?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string }> } | null, ByAnnualDate?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string }> } | null, FallbackPublication?: { __typename: 'FallbackPublication', quote?: { __typename: 'Quote', id: number, body: string } | null } | null };
