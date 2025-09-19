import {gql, NetworkStatus, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';

import useProgressVariables from '../../hooks/useProgressVariables';
import type {_Object} from '../../Paramut';
import staticFallbackQuote from '../../StaticMaterials/fallbackQuote';
import staticFallbackTopic from '../../StaticMaterials/fallbackTopic';
import first from '../../util/first';
import type {
  GetDailyContentQuery,
  GetDailyContentQueryVariables,
} from './useDailyContent.generated';

export type DailyContent<Mut extends boolean = false> = _Object<
  {
    quoteBody?: string;
    quoteSource?: string;
    topicBody?: string;
    isLoading: boolean;
  },
  Mut
>;

export default function useDailyContent(): DailyContent {
  const {daysReached, day, month, period} = useProgressVariables();

  const result = useQuery(GET_DAILY_CONTENT, {
    variables: {daysReached: daysReached ?? 0, day, month},
    returnPartialData: true,
    fetchPolicy: 'cache-and-network',
    pollInterval: __DEV__ ? period : 0,
  });

  const quoteByDaysReached =
    daysReached === undefined
      ? undefined
      : first(result.data?.QuotesByDaysReached?.docs);
  const quoteByAnnualDate = first(result.data?.QuotesByAnnualDate?.docs);
  const fallbackQuote = result.data?.FallbackPublication?.quote;

  const topicByDaysReached =
    daysReached === undefined
      ? undefined
      : first(result.data?.TopicsByDaysReached?.docs);
  const topicByAnnualDate = first(result.data?.TopicsByAnnualDate?.docs);
  const fallbackTopic = result.data?.FallbackPublication?.topic;

  const quote =
    quoteByDaysReached ??
    quoteByAnnualDate ??
    fallbackQuote ??
    staticFallbackQuote;
  const topic =
    topicByDaysReached ??
    topicByAnnualDate ??
    fallbackTopic ??
    staticFallbackTopic;

  return {
    quoteBody: quote.body,
    quoteSource: quote.source,
    topicBody: topic.body,
    isLoading: result.networkStatus === NetworkStatus.loading,
  };
}

const GET_DAILY_CONTENT: TypedDocumentNode<
  GetDailyContentQuery,
  GetDailyContentQueryVariables
> = gql`
  query GetDailyContent($daysReached: Float!, $day: Float!, $month: Float!) {
    QuotesByDaysReached: Quotes(
      limit: 1
      pagination: false
      where: {daysReached: {equals: $daysReached}}
    ) {
      docs {
        ...QuoteContent
      }
    }

    TopicsByDaysReached: Topics(
      limit: 1
      pagination: false
      where: {daysReached: {equals: $daysReached}}
    ) {
      docs {
        ...TopicContent
      }
    }

    QuotesByAnnualDate: Quotes(
      limit: 1
      pagination: false
      where: {
        annualDate__day: {equals: $day}
        annualDate__month: {equals: $month}
      }
    ) {
      docs {
        ...QuoteContent
      }
    }

    TopicsByAnnualDate: Topics(
      limit: 1
      pagination: false
      where: {
        annualDate__day: {equals: $day}
        annualDate__month: {equals: $month}
      }
    ) {
      docs {
        ...TopicContent
      }
    }

    FallbackPublication {
      quote {
        ...QuoteContent
      }
      topic {
        ...TopicContent
      }
    }
  }

  fragment QuoteContent on Quote {
    id
    body
    source
  }

  fragment TopicContent on Topic {
    id
    body
  }
`;
