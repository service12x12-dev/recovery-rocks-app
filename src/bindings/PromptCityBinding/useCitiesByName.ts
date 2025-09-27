import {gql, type TypedDocumentNode} from '@apollo/client';
import {useQuery} from '@apollo/client/react';

import type {_Array, _Object} from '../../Paramut';
import type {
  GetCitiesByNameQuery,
  GetCitiesByNameQueryVariables,
} from './useCitiesByName.generated';

export type UseCitiesByNameProps = {
  name?: string;
};

export type UseCitiesByNameResult = {
  cities: Cities | undefined | null;
};

export type Cities<Mut extends boolean = false> = _Array<City<Mut>>;

export type City<Mut extends boolean = false> = _Object<
  {
    id: number;
    name: string;
  },
  Mut
>;

export default function useCitiesByName(
  props: UseCitiesByNameProps,
): UseCitiesByNameResult {
  const {name} = props;
  const {data} = useQuery(GET_CITIES_BY_NAME, {
    variables: {name},
  });

  return {
    cities: data?.Search?.docs,
  };
}

const GET_CITIES_BY_NAME: TypedDocumentNode<
  GetCitiesByNameQuery,
  GetCitiesByNameQueryVariables
> = gql`
  query GetCitiesByName($name: String) {
    Search: Cities(
      pagination: false
      where: {AND: [{name: {contains: $name}}]}
      sort: "name"
    ) {
      docs {
        id
        name
      }
    }
  }
`;
