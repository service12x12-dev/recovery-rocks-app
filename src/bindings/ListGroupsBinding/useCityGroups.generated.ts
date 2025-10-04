import * as Types from '../../types/__generated__/graphql';

export type GetGroupsByCityIdQueryVariables = Types.Exact<{
  cityId: Types.Scalars['Int']['input'];
  sameCityId: Types.Scalars['JSON']['input'];
}>;


export type GetGroupsByCityIdQuery = { City?: { __typename: 'City', id: number, name: string, timezone: string, phoneNumber: string, phoneNumberDescription: string } | null, SupportGroups?: { __typename: 'SupportGroups', docs: Array<{ __typename: 'SupportGroup', id: number, name: string, _supportGroups_supportGroups_order?: string | null, location: { __typename: 'Location', id: number, street: string, house: string, apartmentOrOffice?: string | null }, events?: { __typename: 'SupportGroup_Events', docs: Array<{ __typename: 'SupportGroupEvent', id: number, sequence: number, day: number, duration: number, updatedAt?: unknown | null, start?: { __typename: 'TimeStruct', hour?: number | null, minute?: number | null } | null }> } | null }> } | null };
