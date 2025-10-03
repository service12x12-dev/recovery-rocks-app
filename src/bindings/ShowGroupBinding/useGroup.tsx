import {gql, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';
import {useMemo} from 'react';

import type {_Object} from '../../Paramut';
import buildScheduleIndex from '../../SupportGroups/buildScheduleIndex';
import type {ScheduleIndex} from '../../SupportGroups/ScheduleIndex';
import type {ScheduleRecords} from '../../SupportGroups/ScheduleRecords';
import type {Millisecond} from '../../Time';
import getLocalTimeIfDiffers from '../../util/getLocalTimeIfDiffers';
import type {GetGroupQuery, GetGroupQueryVariables} from './useGroup.generated';

type UseGroupProps = {
  id: number;
  now: Millisecond;
};

type UseGroupResult = {
  group?: Group | null;
  localTime?: string;
};

export type Group<Mut extends boolean = false> = _Object<
  {
    name: string;
    street: string;
    house: string;
    comment: string | null;
    entrance: string | null;
    intercomCode: string | null;
    floor: string | null;
    apartmentOrOffice: string | null;
    schedule: ScheduleIndex | null;
  },
  Mut
>;

export default function useGroup(props: UseGroupProps): UseGroupResult {
  const {id, now} = props;

  const {data} = useQuery(GET_GROUP, {
    variables: {id},
  });

  const {timezone} = data?.SupportGroup?.location.city ?? {};
  const serverGroup = data?.SupportGroup;
  const group = useMemo<Group | undefined | null>(() => {
    if (!serverGroup) {
      return serverGroup;
    }
    const events = serverGroup.events?.docs;
    return {
      name: serverGroup.name,
      street: serverGroup.location.street,
      house: serverGroup.location.house,
      comment: serverGroup.location.comment ?? null,
      entrance: serverGroup.location.entrance ?? null,
      intercomCode: serverGroup.location.intercomCode ?? null,
      floor: serverGroup.location.floor ?? null,
      apartmentOrOffice: serverGroup.location.apartmentOrOffice ?? null,
      schedule:
        events && events.length > 0
          ? buildScheduleIndex(events as ScheduleRecords)
          : null,
    };
  }, [serverGroup]);

  const localTime = useMemo(
    () => getLocalTimeIfDiffers(now, timezone),
    [now, timezone],
  );

  return {group, localTime};
}

const GET_GROUP: TypedDocumentNode<GetGroupQuery, GetGroupQueryVariables> = gql`
  query GetGroup($id: Int!) {
    SupportGroup(id: $id) {
      id
      name
      location {
        id
        city {
          id
          timezone
        }
        street
        house
        comment
        entrance
        intercomCode
        floor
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
    }
  }
`;
