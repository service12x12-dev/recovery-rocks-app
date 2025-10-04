import * as Types from '../../types/__generated__/graphql';

export type GetGroupQueryVariables = Types.Exact<{
  id: Types.Scalars['Int']['input'];
}>;


export type GetGroupQuery = { SupportGroup?: { __typename: 'SupportGroup', id: number, name: string, location: { __typename: 'Location', id: number, street: string, house: string, comment?: string | null, entrance?: string | null, intercomCode?: string | null, floor?: string | null, apartmentOrOffice?: string | null, city: { __typename: 'City', id: number, name: string, timezone: string } }, events?: { __typename: 'SupportGroup_Events', docs: Array<{ __typename: 'SupportGroupEvent', id: number, sequence: number, day: number, duration: number, updatedAt?: unknown | null, start?: { __typename: 'TimeStruct', hour?: number | null, minute?: number | null } | null }> } | null } | null };
