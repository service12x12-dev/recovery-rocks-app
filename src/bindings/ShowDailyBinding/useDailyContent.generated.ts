import * as Types from '../../types/__generated__/graphql';

export type GetDailyContentQueryVariables = Types.Exact<{
  daysReached: Types.Scalars['Float']['input'];
  day: Types.Scalars['Float']['input'];
  month: Types.Scalars['Float']['input'];
}>;


export type GetDailyContentQuery = { QuotesByDaysReached?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string, source: string }> } | null, TopicsByDaysReached?: { __typename: 'Topics', docs: Array<{ __typename: 'Topic', id: number, body: string }> } | null, QuotesByAnnualDate?: { __typename: 'Quotes', docs: Array<{ __typename: 'Quote', id: number, body: string, source: string }> } | null, TopicsByAnnualDate?: { __typename: 'Topics', docs: Array<{ __typename: 'Topic', id: number, body: string }> } | null, FallbackPublication?: { __typename: 'FallbackPublication', quote?: { __typename: 'Quote', id: number, body: string, source: string } | null, topic?: { __typename: 'Topic', id: number, body: string } | null } | null };

export type QuoteContentFragment = { __typename: 'Quote', id: number, body: string, source: string };

export type TopicContentFragment = { __typename: 'Topic', id: number, body: string };
