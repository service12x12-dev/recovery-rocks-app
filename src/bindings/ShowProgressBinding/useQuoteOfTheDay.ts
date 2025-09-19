import {gql, NetworkStatus, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';
import dayjs from 'dayjs';

import type {_Object} from '../../Paramut';
import {useRoot} from '../../Root';
import staticFallbackQuote from '../../StaticMaterials/fallbackQuote';
import first from '../../util/first';
import type {
  GetFallbackQuoteQuery,
  GetFallbackQuoteQueryVariables,
  GetQuoteByAnnualDateQuery,
  GetQuoteByAnnualDateQueryVariables,
  GetQuoteByDaysReachedQuery,
  GetQuoteByDaysReachedQueryVariables,
} from './useQuoteOfTheDay.generated';

export type QuoteOfTheDay<Mut extends boolean = false> = _Object<
  {
    isLoading: boolean;
    body: string;
  },
  Mut
>;

export default function useQuoteOfTheDay(): QuoteOfTheDay {
  const {currentTime, profileStorage} = useRoot();

  const $target = currentTime.wrapped.startOf('day');

  const {start: startDate} = profileStorage.current ?? {};
  const $start = (
    startDate
      ? dayjs(new Date(startDate.year, startDate.month, startDate.day))
      : currentTime.wrapped
  ).startOf('day');

  const daysReached = $target.diff($start, 'days', false);
  const byDaysReachedResult = useQuery(GET_QUOTE_BY_DAYS_REACHED, {
    skip: !startDate,
    variables: {daysReached},
    pollInterval: currentTime.period,
  });
  const byDaysReached = startDate
    ? first(byDaysReachedResult.data?.Quotes?.docs)
    : undefined;

  const day = $target.date();
  const month = $target.month();
  const byAnnualDateResult = useQuery(GET_QUOTE_BY_ANNUAL_DATE, {
    variables: {day, month},
    pollInterval: currentTime.period,
  });
  const byAnnualDate = first(byAnnualDateResult.data?.Quotes?.docs);

  const fallbackQuoteResult = useQuery(GET_FALLBACK_QUOTE, {
    pollInterval: currentTime.period,
  });
  const fallbackQuote = fallbackQuoteResult.data?.FallbackPublication?.quote;

  const isLoading =
    byDaysReachedResult.networkStatus === NetworkStatus.loading ||
    byAnnualDateResult.networkStatus === NetworkStatus.loading ||
    fallbackQuoteResult.networkStatus === NetworkStatus.loading;

  return {
    ...(byDaysReached ?? byAnnualDate ?? fallbackQuote ?? staticFallbackQuote),
    isLoading,
  };
}

const GET_QUOTE_BY_DAYS_REACHED: TypedDocumentNode<
  GetQuoteByDaysReachedQuery,
  GetQuoteByDaysReachedQueryVariables
> = gql`
  query GetQuoteByDaysReached($daysReached: Float!) {
    Quotes(
      limit: 1
      pagination: false
      where: {daysReached: {equals: $daysReached}}
    ) {
      docs {
        id
        body
      }
    }
  }
`;

const GET_QUOTE_BY_ANNUAL_DATE: TypedDocumentNode<
  GetQuoteByAnnualDateQuery,
  GetQuoteByAnnualDateQueryVariables
> = gql`
  query GetQuoteByAnnualDate($day: Float!, $month: Float!) {
    Quotes(
      limit: 1
      pagination: false
      where: {
        annualDate__day: {equals: $day}
        annualDate__month: {equals: $month}
      }
    ) {
      docs {
        id
        body
      }
    }
  }
`;

const GET_FALLBACK_QUOTE: TypedDocumentNode<
  GetFallbackQuoteQuery,
  GetFallbackQuoteQueryVariables
> = gql`
  query GetFallbackQuote {
    FallbackPublication {
      quote {
        id
        body
      }
    }
  }
`;
