import * as Types from '../../types/__generated__/graphql';

export type GetCardsQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type GetCardsQuery = { Cards?: { __typename: 'Cards', docs: Array<{ __typename: 'Card', id: number, title: string, backgroundColor: string, textColor: string, borderColor: string }> } | null };
