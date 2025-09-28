import {gql, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';

import type {_Object} from '../../Paramut';
import type {
  GetGroupsByCityIdQuery,
  GetGroupsByCityIdQueryVariables,
} from './useCityGroups.generated';

export type UseCityGroupsProps = {
  cityId: number;
};

export type UseCityGroupsResult = {
  city?: City | null;
};

export type City<Mut extends boolean = false> = _Object<
  {
    name?: string;
    phoneNumber?: string;
    phoneNumberDescription?: string;
  },
  Mut
>;

export default function useCityGroups(
  props: UseCityGroupsProps,
): UseCityGroupsResult {
  const {cityId} = props;
  const {data} = useQuery(GET_GROUPS_BY_CITY_ID, {
    variables: {cityId},
    returnPartialData: true,
    fetchPolicy: 'cache-and-network',
  });
  return {city: data?.City};
}

const GET_GROUPS_BY_CITY_ID: TypedDocumentNode<
  GetGroupsByCityIdQuery,
  GetGroupsByCityIdQueryVariables
> = gql`
  query GetGroupsByCityId($cityId: Int!) {
    City(id: $cityId) {
      id
      name
      phoneNumber
      phoneNumberDescription
    }
  }
`;
