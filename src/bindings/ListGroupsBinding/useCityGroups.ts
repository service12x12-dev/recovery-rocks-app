import {gql, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';
import {useMemo} from 'react';

import {RussianDayOfTheWeek} from '../../i18n/RussianDayOfTheWeek';
import type {_Array, _Object} from '../../Paramut';
import buildScheduleIndex from '../../SupportGroups/buildScheduleIndex';
import getUpcomingEvent from '../../SupportGroups/getUpcomingEvent';
import type {ScheduleRecords} from '../../SupportGroups/ScheduleRecords';
import type {Millisecond} from '../../Time';
import type {
  GetGroupsByCityIdQuery,
  GetGroupsByCityIdQueryVariables,
} from './useCityGroups.generated';

export type UseCityGroupsProps = {
  now: Millisecond;
  cityId: number;
};

export type UseCityGroupsResult = {
  city?: City | null;
  groups?: Groups | null;
};

export type City<Mut extends boolean = false> = _Object<
  {
    name?: string;
    phoneNumber?: string;
    phoneNumberDescription?: string;
  },
  Mut
>;

export type Groups<Mut extends boolean = false> = _Array<Group<Mut>, Mut>;

export type Group<Mut extends boolean = false> = _Object<
  {
    id: number;
    name: string;
    address: string;
    upcomingEvent: {day: string; start: string} | null;
  },
  Mut
>;

export default function useCityGroups(
  props: UseCityGroupsProps,
): UseCityGroupsResult {
  const {now, cityId} = props;
  const {data} = useQuery(GET_GROUPS_BY_CITY_ID, {
    variables: {cityId, sameCityId: cityId},
    fetchPolicy: 'cache-and-network',
  });
  const supportGroupDocs = data?.SupportGroups?.docs;
  const groups = useMemo(
    () =>
      supportGroupDocs?.map<Group>(_ => {
        const upcomingEvent = getUpcomingEvent(
          now,
          buildScheduleIndex(
            (_.events?.docs as ScheduleRecords | undefined) ?? [],
          ),
        );
        return {
          id: _.id,
          name: _.name,
          address: shortAddress(_.location),
          upcomingEvent: upcomingEvent
            ? {
                day: RussianDayOfTheWeek[upcomingEvent.day],
                start: upcomingEvent.start,
              }
            : null,
        };
      }),
    [now, supportGroupDocs],
  );
  return {city: data?.City, groups};
}

const GET_GROUPS_BY_CITY_ID: TypedDocumentNode<
  GetGroupsByCityIdQuery,
  GetGroupsByCityIdQueryVariables
> = gql`
  query GetGroupsByCityId($cityId: Int!, $sameCityId: JSON!) {
    City(id: $cityId) {
      id
      name
      phoneNumber
      phoneNumberDescription
    }
    SupportGroups(
      pagination: false
      where: {city: {equals: $sameCityId}}
      sort: "_supportGroups_supportGroups_order"
    ) {
      docs {
        id
        name
        location {
          id
          street
          house
          apartmentOrOffice
        }
        events(limit: 0) {
          docs {
            id
            day
            start {
              hour
              minute
            }
            duration
          }
        }
        _supportGroups_supportGroups_order
      }
    }
  }
`;

type Address = {
  street: string;
  house: string;
  apartmentOrOffice?: string | null;
};

function shortAddress(_: Address) {
  return [...compact([`${_.street} ${_.house}`, _.apartmentOrOffice])].join(
    ', ',
  );
}

function* compact<T>(
  source: Iterable<T | undefined | null>,
): IterableIterator<T> {
  for (const element of source) {
    if (element !== undefined && element !== null) {
      yield element;
    }
  }
}
