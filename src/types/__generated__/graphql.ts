export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: { input: any; output: any; }
  /** A field whose value conforms to the standard internet email address format as specified in HTML Spec: https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address. */
  EmailAddress: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `JSONObject` scalar type represents JSON objects as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSONObject: { input: any; output: any; }
};

export type Access = {
  __typename?: 'Access';
  canAccessAdmin: Scalars['Boolean']['output'];
  cardSet?: Maybe<CardSetAccess>;
  cards?: Maybe<CardsAccess>;
  cities?: Maybe<CitiesAccess>;
  fallbackPublications?: Maybe<FallbackPublicationsAccess>;
  locations?: Maybe<LocationsAccess>;
  payload_locked_documents?: Maybe<Payload_Locked_DocumentsAccess>;
  payload_preferences?: Maybe<Payload_PreferencesAccess>;
  quotes?: Maybe<QuotesAccess>;
  supportGroupEvents?: Maybe<SupportGroupEventsAccess>;
  supportGroups?: Maybe<SupportGroupsAccess>;
  topics?: Maybe<TopicsAccess>;
  users?: Maybe<UsersAccess>;
};

export type Card = {
  __typename?: 'Card';
  backgroundColor: Scalars['String']['output'];
  body: Scalars['String']['output'];
  borderColor: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['Int']['output'];
  textColor: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type CardSet = {
  __typename?: 'CardSet';
  cards?: Maybe<Array<Card>>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type CardSetDocAccessFields = {
  __typename?: 'CardSetDocAccessFields';
  cards?: Maybe<CardSetDocAccessFields_Cards>;
  createdAt?: Maybe<CardSetDocAccessFields_CreatedAt>;
  updatedAt?: Maybe<CardSetDocAccessFields_UpdatedAt>;
};

export type CardSetDocAccessFields_Cards = {
  __typename?: 'CardSetDocAccessFields_cards';
  create?: Maybe<CardSetDocAccessFields_Cards_Create>;
  delete?: Maybe<CardSetDocAccessFields_Cards_Delete>;
  read?: Maybe<CardSetDocAccessFields_Cards_Read>;
  update?: Maybe<CardSetDocAccessFields_Cards_Update>;
};

export type CardSetDocAccessFields_Cards_Create = {
  __typename?: 'CardSetDocAccessFields_cards_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_Cards_Delete = {
  __typename?: 'CardSetDocAccessFields_cards_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_Cards_Read = {
  __typename?: 'CardSetDocAccessFields_cards_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_Cards_Update = {
  __typename?: 'CardSetDocAccessFields_cards_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_CreatedAt = {
  __typename?: 'CardSetDocAccessFields_createdAt';
  create?: Maybe<CardSetDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<CardSetDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<CardSetDocAccessFields_CreatedAt_Read>;
  update?: Maybe<CardSetDocAccessFields_CreatedAt_Update>;
};

export type CardSetDocAccessFields_CreatedAt_Create = {
  __typename?: 'CardSetDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_CreatedAt_Delete = {
  __typename?: 'CardSetDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_CreatedAt_Read = {
  __typename?: 'CardSetDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_CreatedAt_Update = {
  __typename?: 'CardSetDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_UpdatedAt = {
  __typename?: 'CardSetDocAccessFields_updatedAt';
  create?: Maybe<CardSetDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<CardSetDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<CardSetDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<CardSetDocAccessFields_UpdatedAt_Update>;
};

export type CardSetDocAccessFields_UpdatedAt_Create = {
  __typename?: 'CardSetDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'CardSetDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_UpdatedAt_Read = {
  __typename?: 'CardSetDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetDocAccessFields_UpdatedAt_Update = {
  __typename?: 'CardSetDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields = {
  __typename?: 'CardSetFields';
  cards?: Maybe<CardSetFields_Cards>;
  createdAt?: Maybe<CardSetFields_CreatedAt>;
  updatedAt?: Maybe<CardSetFields_UpdatedAt>;
};

export type CardSetFields_Cards = {
  __typename?: 'CardSetFields_cards';
  create?: Maybe<CardSetFields_Cards_Create>;
  delete?: Maybe<CardSetFields_Cards_Delete>;
  read?: Maybe<CardSetFields_Cards_Read>;
  update?: Maybe<CardSetFields_Cards_Update>;
};

export type CardSetFields_Cards_Create = {
  __typename?: 'CardSetFields_cards_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_Cards_Delete = {
  __typename?: 'CardSetFields_cards_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_Cards_Read = {
  __typename?: 'CardSetFields_cards_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_Cards_Update = {
  __typename?: 'CardSetFields_cards_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_CreatedAt = {
  __typename?: 'CardSetFields_createdAt';
  create?: Maybe<CardSetFields_CreatedAt_Create>;
  delete?: Maybe<CardSetFields_CreatedAt_Delete>;
  read?: Maybe<CardSetFields_CreatedAt_Read>;
  update?: Maybe<CardSetFields_CreatedAt_Update>;
};

export type CardSetFields_CreatedAt_Create = {
  __typename?: 'CardSetFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_CreatedAt_Delete = {
  __typename?: 'CardSetFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_CreatedAt_Read = {
  __typename?: 'CardSetFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_CreatedAt_Update = {
  __typename?: 'CardSetFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_UpdatedAt = {
  __typename?: 'CardSetFields_updatedAt';
  create?: Maybe<CardSetFields_UpdatedAt_Create>;
  delete?: Maybe<CardSetFields_UpdatedAt_Delete>;
  read?: Maybe<CardSetFields_UpdatedAt_Read>;
  update?: Maybe<CardSetFields_UpdatedAt_Update>;
};

export type CardSetFields_UpdatedAt_Create = {
  __typename?: 'CardSetFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_UpdatedAt_Delete = {
  __typename?: 'CardSetFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_UpdatedAt_Read = {
  __typename?: 'CardSetFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardSetFields_UpdatedAt_Update = {
  __typename?: 'CardSetFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardSetReadAccess = {
  __typename?: 'CardSetReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardSetReadDocAccess = {
  __typename?: 'CardSetReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardSetUpdateAccess = {
  __typename?: 'CardSetUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardSetUpdateDocAccess = {
  __typename?: 'CardSetUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type Card_BackgroundColor_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Card_Body_Operator = {
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
};

export type Card_BorderColor_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Card_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Card_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type Card_TextColor_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Card_Title_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Card_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Card_Where = {
  AND?: InputMaybe<Array<InputMaybe<Card_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Card_Where_Or>>>;
  backgroundColor?: InputMaybe<Card_BackgroundColor_Operator>;
  body?: InputMaybe<Card_Body_Operator>;
  borderColor?: InputMaybe<Card_BorderColor_Operator>;
  createdAt?: InputMaybe<Card_CreatedAt_Operator>;
  id?: InputMaybe<Card_Id_Operator>;
  textColor?: InputMaybe<Card_TextColor_Operator>;
  title?: InputMaybe<Card_Title_Operator>;
  updatedAt?: InputMaybe<Card_UpdatedAt_Operator>;
};

export type Card_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<Card_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Card_Where_Or>>>;
  backgroundColor?: InputMaybe<Card_BackgroundColor_Operator>;
  body?: InputMaybe<Card_Body_Operator>;
  borderColor?: InputMaybe<Card_BorderColor_Operator>;
  createdAt?: InputMaybe<Card_CreatedAt_Operator>;
  id?: InputMaybe<Card_Id_Operator>;
  textColor?: InputMaybe<Card_TextColor_Operator>;
  title?: InputMaybe<Card_Title_Operator>;
  updatedAt?: InputMaybe<Card_UpdatedAt_Operator>;
};

export type Card_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<Card_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Card_Where_Or>>>;
  backgroundColor?: InputMaybe<Card_BackgroundColor_Operator>;
  body?: InputMaybe<Card_Body_Operator>;
  borderColor?: InputMaybe<Card_BorderColor_Operator>;
  createdAt?: InputMaybe<Card_CreatedAt_Operator>;
  id?: InputMaybe<Card_Id_Operator>;
  textColor?: InputMaybe<Card_TextColor_Operator>;
  title?: InputMaybe<Card_Title_Operator>;
  updatedAt?: InputMaybe<Card_UpdatedAt_Operator>;
};

export type Cards = {
  __typename?: 'Cards';
  docs: Array<Card>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type CardsCreateAccess = {
  __typename?: 'CardsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsCreateDocAccess = {
  __typename?: 'CardsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsDeleteAccess = {
  __typename?: 'CardsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsDeleteDocAccess = {
  __typename?: 'CardsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsDocAccessFields = {
  __typename?: 'CardsDocAccessFields';
  backgroundColor?: Maybe<CardsDocAccessFields_BackgroundColor>;
  body?: Maybe<CardsDocAccessFields_Body>;
  borderColor?: Maybe<CardsDocAccessFields_BorderColor>;
  createdAt?: Maybe<CardsDocAccessFields_CreatedAt>;
  textColor?: Maybe<CardsDocAccessFields_TextColor>;
  title?: Maybe<CardsDocAccessFields_Title>;
  updatedAt?: Maybe<CardsDocAccessFields_UpdatedAt>;
};

export type CardsDocAccessFields_BackgroundColor = {
  __typename?: 'CardsDocAccessFields_backgroundColor';
  create?: Maybe<CardsDocAccessFields_BackgroundColor_Create>;
  delete?: Maybe<CardsDocAccessFields_BackgroundColor_Delete>;
  read?: Maybe<CardsDocAccessFields_BackgroundColor_Read>;
  update?: Maybe<CardsDocAccessFields_BackgroundColor_Update>;
};

export type CardsDocAccessFields_BackgroundColor_Create = {
  __typename?: 'CardsDocAccessFields_backgroundColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BackgroundColor_Delete = {
  __typename?: 'CardsDocAccessFields_backgroundColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BackgroundColor_Read = {
  __typename?: 'CardsDocAccessFields_backgroundColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BackgroundColor_Update = {
  __typename?: 'CardsDocAccessFields_backgroundColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Body = {
  __typename?: 'CardsDocAccessFields_body';
  create?: Maybe<CardsDocAccessFields_Body_Create>;
  delete?: Maybe<CardsDocAccessFields_Body_Delete>;
  read?: Maybe<CardsDocAccessFields_Body_Read>;
  update?: Maybe<CardsDocAccessFields_Body_Update>;
};

export type CardsDocAccessFields_Body_Create = {
  __typename?: 'CardsDocAccessFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Body_Delete = {
  __typename?: 'CardsDocAccessFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Body_Read = {
  __typename?: 'CardsDocAccessFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Body_Update = {
  __typename?: 'CardsDocAccessFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BorderColor = {
  __typename?: 'CardsDocAccessFields_borderColor';
  create?: Maybe<CardsDocAccessFields_BorderColor_Create>;
  delete?: Maybe<CardsDocAccessFields_BorderColor_Delete>;
  read?: Maybe<CardsDocAccessFields_BorderColor_Read>;
  update?: Maybe<CardsDocAccessFields_BorderColor_Update>;
};

export type CardsDocAccessFields_BorderColor_Create = {
  __typename?: 'CardsDocAccessFields_borderColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BorderColor_Delete = {
  __typename?: 'CardsDocAccessFields_borderColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BorderColor_Read = {
  __typename?: 'CardsDocAccessFields_borderColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_BorderColor_Update = {
  __typename?: 'CardsDocAccessFields_borderColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_CreatedAt = {
  __typename?: 'CardsDocAccessFields_createdAt';
  create?: Maybe<CardsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<CardsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<CardsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<CardsDocAccessFields_CreatedAt_Update>;
};

export type CardsDocAccessFields_CreatedAt_Create = {
  __typename?: 'CardsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'CardsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_CreatedAt_Read = {
  __typename?: 'CardsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_CreatedAt_Update = {
  __typename?: 'CardsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_TextColor = {
  __typename?: 'CardsDocAccessFields_textColor';
  create?: Maybe<CardsDocAccessFields_TextColor_Create>;
  delete?: Maybe<CardsDocAccessFields_TextColor_Delete>;
  read?: Maybe<CardsDocAccessFields_TextColor_Read>;
  update?: Maybe<CardsDocAccessFields_TextColor_Update>;
};

export type CardsDocAccessFields_TextColor_Create = {
  __typename?: 'CardsDocAccessFields_textColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_TextColor_Delete = {
  __typename?: 'CardsDocAccessFields_textColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_TextColor_Read = {
  __typename?: 'CardsDocAccessFields_textColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_TextColor_Update = {
  __typename?: 'CardsDocAccessFields_textColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Title = {
  __typename?: 'CardsDocAccessFields_title';
  create?: Maybe<CardsDocAccessFields_Title_Create>;
  delete?: Maybe<CardsDocAccessFields_Title_Delete>;
  read?: Maybe<CardsDocAccessFields_Title_Read>;
  update?: Maybe<CardsDocAccessFields_Title_Update>;
};

export type CardsDocAccessFields_Title_Create = {
  __typename?: 'CardsDocAccessFields_title_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Title_Delete = {
  __typename?: 'CardsDocAccessFields_title_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Title_Read = {
  __typename?: 'CardsDocAccessFields_title_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_Title_Update = {
  __typename?: 'CardsDocAccessFields_title_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_UpdatedAt = {
  __typename?: 'CardsDocAccessFields_updatedAt';
  create?: Maybe<CardsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<CardsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<CardsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<CardsDocAccessFields_UpdatedAt_Update>;
};

export type CardsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'CardsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'CardsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'CardsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'CardsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields = {
  __typename?: 'CardsFields';
  backgroundColor?: Maybe<CardsFields_BackgroundColor>;
  body?: Maybe<CardsFields_Body>;
  borderColor?: Maybe<CardsFields_BorderColor>;
  createdAt?: Maybe<CardsFields_CreatedAt>;
  textColor?: Maybe<CardsFields_TextColor>;
  title?: Maybe<CardsFields_Title>;
  updatedAt?: Maybe<CardsFields_UpdatedAt>;
};

export type CardsFields_BackgroundColor = {
  __typename?: 'CardsFields_backgroundColor';
  create?: Maybe<CardsFields_BackgroundColor_Create>;
  delete?: Maybe<CardsFields_BackgroundColor_Delete>;
  read?: Maybe<CardsFields_BackgroundColor_Read>;
  update?: Maybe<CardsFields_BackgroundColor_Update>;
};

export type CardsFields_BackgroundColor_Create = {
  __typename?: 'CardsFields_backgroundColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BackgroundColor_Delete = {
  __typename?: 'CardsFields_backgroundColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BackgroundColor_Read = {
  __typename?: 'CardsFields_backgroundColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BackgroundColor_Update = {
  __typename?: 'CardsFields_backgroundColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Body = {
  __typename?: 'CardsFields_body';
  create?: Maybe<CardsFields_Body_Create>;
  delete?: Maybe<CardsFields_Body_Delete>;
  read?: Maybe<CardsFields_Body_Read>;
  update?: Maybe<CardsFields_Body_Update>;
};

export type CardsFields_Body_Create = {
  __typename?: 'CardsFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Body_Delete = {
  __typename?: 'CardsFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Body_Read = {
  __typename?: 'CardsFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Body_Update = {
  __typename?: 'CardsFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BorderColor = {
  __typename?: 'CardsFields_borderColor';
  create?: Maybe<CardsFields_BorderColor_Create>;
  delete?: Maybe<CardsFields_BorderColor_Delete>;
  read?: Maybe<CardsFields_BorderColor_Read>;
  update?: Maybe<CardsFields_BorderColor_Update>;
};

export type CardsFields_BorderColor_Create = {
  __typename?: 'CardsFields_borderColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BorderColor_Delete = {
  __typename?: 'CardsFields_borderColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BorderColor_Read = {
  __typename?: 'CardsFields_borderColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_BorderColor_Update = {
  __typename?: 'CardsFields_borderColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_CreatedAt = {
  __typename?: 'CardsFields_createdAt';
  create?: Maybe<CardsFields_CreatedAt_Create>;
  delete?: Maybe<CardsFields_CreatedAt_Delete>;
  read?: Maybe<CardsFields_CreatedAt_Read>;
  update?: Maybe<CardsFields_CreatedAt_Update>;
};

export type CardsFields_CreatedAt_Create = {
  __typename?: 'CardsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_CreatedAt_Delete = {
  __typename?: 'CardsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_CreatedAt_Read = {
  __typename?: 'CardsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_CreatedAt_Update = {
  __typename?: 'CardsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_TextColor = {
  __typename?: 'CardsFields_textColor';
  create?: Maybe<CardsFields_TextColor_Create>;
  delete?: Maybe<CardsFields_TextColor_Delete>;
  read?: Maybe<CardsFields_TextColor_Read>;
  update?: Maybe<CardsFields_TextColor_Update>;
};

export type CardsFields_TextColor_Create = {
  __typename?: 'CardsFields_textColor_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_TextColor_Delete = {
  __typename?: 'CardsFields_textColor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_TextColor_Read = {
  __typename?: 'CardsFields_textColor_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_TextColor_Update = {
  __typename?: 'CardsFields_textColor_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Title = {
  __typename?: 'CardsFields_title';
  create?: Maybe<CardsFields_Title_Create>;
  delete?: Maybe<CardsFields_Title_Delete>;
  read?: Maybe<CardsFields_Title_Read>;
  update?: Maybe<CardsFields_Title_Update>;
};

export type CardsFields_Title_Create = {
  __typename?: 'CardsFields_title_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Title_Delete = {
  __typename?: 'CardsFields_title_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Title_Read = {
  __typename?: 'CardsFields_title_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_Title_Update = {
  __typename?: 'CardsFields_title_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_UpdatedAt = {
  __typename?: 'CardsFields_updatedAt';
  create?: Maybe<CardsFields_UpdatedAt_Create>;
  delete?: Maybe<CardsFields_UpdatedAt_Delete>;
  read?: Maybe<CardsFields_UpdatedAt_Read>;
  update?: Maybe<CardsFields_UpdatedAt_Update>;
};

export type CardsFields_UpdatedAt_Create = {
  __typename?: 'CardsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_UpdatedAt_Delete = {
  __typename?: 'CardsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_UpdatedAt_Read = {
  __typename?: 'CardsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CardsFields_UpdatedAt_Update = {
  __typename?: 'CardsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CardsReadAccess = {
  __typename?: 'CardsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsReadDocAccess = {
  __typename?: 'CardsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsUpdateAccess = {
  __typename?: 'CardsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardsUpdateDocAccess = {
  __typename?: 'CardsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type Cities = {
  __typename?: 'Cities';
  docs: Array<City>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type CitiesCreateAccess = {
  __typename?: 'CitiesCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesCreateDocAccess = {
  __typename?: 'CitiesCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesDeleteAccess = {
  __typename?: 'CitiesDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesDeleteDocAccess = {
  __typename?: 'CitiesDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesDocAccessFields = {
  __typename?: 'CitiesDocAccessFields';
  createdAt?: Maybe<CitiesDocAccessFields_CreatedAt>;
  idString?: Maybe<CitiesDocAccessFields_IdString>;
  name?: Maybe<CitiesDocAccessFields_Name>;
  phoneNumber?: Maybe<CitiesDocAccessFields_PhoneNumber>;
  phoneNumberDescription?: Maybe<CitiesDocAccessFields_PhoneNumberDescription>;
  supportGroups?: Maybe<CitiesDocAccessFields_SupportGroups>;
  timezone?: Maybe<CitiesDocAccessFields_Timezone>;
  updatedAt?: Maybe<CitiesDocAccessFields_UpdatedAt>;
};

export type CitiesDocAccessFields_CreatedAt = {
  __typename?: 'CitiesDocAccessFields_createdAt';
  create?: Maybe<CitiesDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<CitiesDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<CitiesDocAccessFields_CreatedAt_Read>;
  update?: Maybe<CitiesDocAccessFields_CreatedAt_Update>;
};

export type CitiesDocAccessFields_CreatedAt_Create = {
  __typename?: 'CitiesDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_CreatedAt_Delete = {
  __typename?: 'CitiesDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_CreatedAt_Read = {
  __typename?: 'CitiesDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_CreatedAt_Update = {
  __typename?: 'CitiesDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_IdString = {
  __typename?: 'CitiesDocAccessFields_idString';
  create?: Maybe<CitiesDocAccessFields_IdString_Create>;
  delete?: Maybe<CitiesDocAccessFields_IdString_Delete>;
  read?: Maybe<CitiesDocAccessFields_IdString_Read>;
  update?: Maybe<CitiesDocAccessFields_IdString_Update>;
};

export type CitiesDocAccessFields_IdString_Create = {
  __typename?: 'CitiesDocAccessFields_idString_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_IdString_Delete = {
  __typename?: 'CitiesDocAccessFields_idString_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_IdString_Read = {
  __typename?: 'CitiesDocAccessFields_idString_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_IdString_Update = {
  __typename?: 'CitiesDocAccessFields_idString_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Name = {
  __typename?: 'CitiesDocAccessFields_name';
  create?: Maybe<CitiesDocAccessFields_Name_Create>;
  delete?: Maybe<CitiesDocAccessFields_Name_Delete>;
  read?: Maybe<CitiesDocAccessFields_Name_Read>;
  update?: Maybe<CitiesDocAccessFields_Name_Update>;
};

export type CitiesDocAccessFields_Name_Create = {
  __typename?: 'CitiesDocAccessFields_name_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Name_Delete = {
  __typename?: 'CitiesDocAccessFields_name_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Name_Read = {
  __typename?: 'CitiesDocAccessFields_name_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Name_Update = {
  __typename?: 'CitiesDocAccessFields_name_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumber = {
  __typename?: 'CitiesDocAccessFields_phoneNumber';
  create?: Maybe<CitiesDocAccessFields_PhoneNumber_Create>;
  delete?: Maybe<CitiesDocAccessFields_PhoneNumber_Delete>;
  read?: Maybe<CitiesDocAccessFields_PhoneNumber_Read>;
  update?: Maybe<CitiesDocAccessFields_PhoneNumber_Update>;
};

export type CitiesDocAccessFields_PhoneNumberDescription = {
  __typename?: 'CitiesDocAccessFields_phoneNumberDescription';
  create?: Maybe<CitiesDocAccessFields_PhoneNumberDescription_Create>;
  delete?: Maybe<CitiesDocAccessFields_PhoneNumberDescription_Delete>;
  read?: Maybe<CitiesDocAccessFields_PhoneNumberDescription_Read>;
  update?: Maybe<CitiesDocAccessFields_PhoneNumberDescription_Update>;
};

export type CitiesDocAccessFields_PhoneNumberDescription_Create = {
  __typename?: 'CitiesDocAccessFields_phoneNumberDescription_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumberDescription_Delete = {
  __typename?: 'CitiesDocAccessFields_phoneNumberDescription_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumberDescription_Read = {
  __typename?: 'CitiesDocAccessFields_phoneNumberDescription_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumberDescription_Update = {
  __typename?: 'CitiesDocAccessFields_phoneNumberDescription_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumber_Create = {
  __typename?: 'CitiesDocAccessFields_phoneNumber_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumber_Delete = {
  __typename?: 'CitiesDocAccessFields_phoneNumber_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumber_Read = {
  __typename?: 'CitiesDocAccessFields_phoneNumber_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_PhoneNumber_Update = {
  __typename?: 'CitiesDocAccessFields_phoneNumber_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_SupportGroups = {
  __typename?: 'CitiesDocAccessFields_supportGroups';
  create?: Maybe<CitiesDocAccessFields_SupportGroups_Create>;
  delete?: Maybe<CitiesDocAccessFields_SupportGroups_Delete>;
  read?: Maybe<CitiesDocAccessFields_SupportGroups_Read>;
  update?: Maybe<CitiesDocAccessFields_SupportGroups_Update>;
};

export type CitiesDocAccessFields_SupportGroups_Create = {
  __typename?: 'CitiesDocAccessFields_supportGroups_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_SupportGroups_Delete = {
  __typename?: 'CitiesDocAccessFields_supportGroups_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_SupportGroups_Read = {
  __typename?: 'CitiesDocAccessFields_supportGroups_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_SupportGroups_Update = {
  __typename?: 'CitiesDocAccessFields_supportGroups_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Timezone = {
  __typename?: 'CitiesDocAccessFields_timezone';
  create?: Maybe<CitiesDocAccessFields_Timezone_Create>;
  delete?: Maybe<CitiesDocAccessFields_Timezone_Delete>;
  read?: Maybe<CitiesDocAccessFields_Timezone_Read>;
  update?: Maybe<CitiesDocAccessFields_Timezone_Update>;
};

export type CitiesDocAccessFields_Timezone_Create = {
  __typename?: 'CitiesDocAccessFields_timezone_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Timezone_Delete = {
  __typename?: 'CitiesDocAccessFields_timezone_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Timezone_Read = {
  __typename?: 'CitiesDocAccessFields_timezone_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_Timezone_Update = {
  __typename?: 'CitiesDocAccessFields_timezone_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_UpdatedAt = {
  __typename?: 'CitiesDocAccessFields_updatedAt';
  create?: Maybe<CitiesDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<CitiesDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<CitiesDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<CitiesDocAccessFields_UpdatedAt_Update>;
};

export type CitiesDocAccessFields_UpdatedAt_Create = {
  __typename?: 'CitiesDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'CitiesDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_UpdatedAt_Read = {
  __typename?: 'CitiesDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesDocAccessFields_UpdatedAt_Update = {
  __typename?: 'CitiesDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields = {
  __typename?: 'CitiesFields';
  createdAt?: Maybe<CitiesFields_CreatedAt>;
  idString?: Maybe<CitiesFields_IdString>;
  name?: Maybe<CitiesFields_Name>;
  phoneNumber?: Maybe<CitiesFields_PhoneNumber>;
  phoneNumberDescription?: Maybe<CitiesFields_PhoneNumberDescription>;
  supportGroups?: Maybe<CitiesFields_SupportGroups>;
  timezone?: Maybe<CitiesFields_Timezone>;
  updatedAt?: Maybe<CitiesFields_UpdatedAt>;
};

export type CitiesFields_CreatedAt = {
  __typename?: 'CitiesFields_createdAt';
  create?: Maybe<CitiesFields_CreatedAt_Create>;
  delete?: Maybe<CitiesFields_CreatedAt_Delete>;
  read?: Maybe<CitiesFields_CreatedAt_Read>;
  update?: Maybe<CitiesFields_CreatedAt_Update>;
};

export type CitiesFields_CreatedAt_Create = {
  __typename?: 'CitiesFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_CreatedAt_Delete = {
  __typename?: 'CitiesFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_CreatedAt_Read = {
  __typename?: 'CitiesFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_CreatedAt_Update = {
  __typename?: 'CitiesFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_IdString = {
  __typename?: 'CitiesFields_idString';
  create?: Maybe<CitiesFields_IdString_Create>;
  delete?: Maybe<CitiesFields_IdString_Delete>;
  read?: Maybe<CitiesFields_IdString_Read>;
  update?: Maybe<CitiesFields_IdString_Update>;
};

export type CitiesFields_IdString_Create = {
  __typename?: 'CitiesFields_idString_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_IdString_Delete = {
  __typename?: 'CitiesFields_idString_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_IdString_Read = {
  __typename?: 'CitiesFields_idString_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_IdString_Update = {
  __typename?: 'CitiesFields_idString_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Name = {
  __typename?: 'CitiesFields_name';
  create?: Maybe<CitiesFields_Name_Create>;
  delete?: Maybe<CitiesFields_Name_Delete>;
  read?: Maybe<CitiesFields_Name_Read>;
  update?: Maybe<CitiesFields_Name_Update>;
};

export type CitiesFields_Name_Create = {
  __typename?: 'CitiesFields_name_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Name_Delete = {
  __typename?: 'CitiesFields_name_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Name_Read = {
  __typename?: 'CitiesFields_name_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Name_Update = {
  __typename?: 'CitiesFields_name_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumber = {
  __typename?: 'CitiesFields_phoneNumber';
  create?: Maybe<CitiesFields_PhoneNumber_Create>;
  delete?: Maybe<CitiesFields_PhoneNumber_Delete>;
  read?: Maybe<CitiesFields_PhoneNumber_Read>;
  update?: Maybe<CitiesFields_PhoneNumber_Update>;
};

export type CitiesFields_PhoneNumberDescription = {
  __typename?: 'CitiesFields_phoneNumberDescription';
  create?: Maybe<CitiesFields_PhoneNumberDescription_Create>;
  delete?: Maybe<CitiesFields_PhoneNumberDescription_Delete>;
  read?: Maybe<CitiesFields_PhoneNumberDescription_Read>;
  update?: Maybe<CitiesFields_PhoneNumberDescription_Update>;
};

export type CitiesFields_PhoneNumberDescription_Create = {
  __typename?: 'CitiesFields_phoneNumberDescription_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumberDescription_Delete = {
  __typename?: 'CitiesFields_phoneNumberDescription_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumberDescription_Read = {
  __typename?: 'CitiesFields_phoneNumberDescription_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumberDescription_Update = {
  __typename?: 'CitiesFields_phoneNumberDescription_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumber_Create = {
  __typename?: 'CitiesFields_phoneNumber_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumber_Delete = {
  __typename?: 'CitiesFields_phoneNumber_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumber_Read = {
  __typename?: 'CitiesFields_phoneNumber_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_PhoneNumber_Update = {
  __typename?: 'CitiesFields_phoneNumber_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_SupportGroups = {
  __typename?: 'CitiesFields_supportGroups';
  create?: Maybe<CitiesFields_SupportGroups_Create>;
  delete?: Maybe<CitiesFields_SupportGroups_Delete>;
  read?: Maybe<CitiesFields_SupportGroups_Read>;
  update?: Maybe<CitiesFields_SupportGroups_Update>;
};

export type CitiesFields_SupportGroups_Create = {
  __typename?: 'CitiesFields_supportGroups_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_SupportGroups_Delete = {
  __typename?: 'CitiesFields_supportGroups_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_SupportGroups_Read = {
  __typename?: 'CitiesFields_supportGroups_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_SupportGroups_Update = {
  __typename?: 'CitiesFields_supportGroups_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Timezone = {
  __typename?: 'CitiesFields_timezone';
  create?: Maybe<CitiesFields_Timezone_Create>;
  delete?: Maybe<CitiesFields_Timezone_Delete>;
  read?: Maybe<CitiesFields_Timezone_Read>;
  update?: Maybe<CitiesFields_Timezone_Update>;
};

export type CitiesFields_Timezone_Create = {
  __typename?: 'CitiesFields_timezone_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Timezone_Delete = {
  __typename?: 'CitiesFields_timezone_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Timezone_Read = {
  __typename?: 'CitiesFields_timezone_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_Timezone_Update = {
  __typename?: 'CitiesFields_timezone_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_UpdatedAt = {
  __typename?: 'CitiesFields_updatedAt';
  create?: Maybe<CitiesFields_UpdatedAt_Create>;
  delete?: Maybe<CitiesFields_UpdatedAt_Delete>;
  read?: Maybe<CitiesFields_UpdatedAt_Read>;
  update?: Maybe<CitiesFields_UpdatedAt_Update>;
};

export type CitiesFields_UpdatedAt_Create = {
  __typename?: 'CitiesFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_UpdatedAt_Delete = {
  __typename?: 'CitiesFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_UpdatedAt_Read = {
  __typename?: 'CitiesFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type CitiesFields_UpdatedAt_Update = {
  __typename?: 'CitiesFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type CitiesReadAccess = {
  __typename?: 'CitiesReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesReadDocAccess = {
  __typename?: 'CitiesReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesUpdateAccess = {
  __typename?: 'CitiesUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CitiesUpdateDocAccess = {
  __typename?: 'CitiesUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type City = {
  __typename?: 'City';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['Int']['output'];
  idString?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  phoneNumberDescription: Scalars['String']['output'];
  supportGroups?: Maybe<City_SupportGroups>;
  timezone: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};


export type CitySupportGroupsArgs = {
  count?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<SupportGroup_Where>;
};

export type City_SupportGroups = {
  __typename?: 'City_SupportGroups';
  docs: Array<SupportGroup>;
  hasNextPage: Scalars['Boolean']['output'];
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type City_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type City_IdString_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type City_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type City_Name_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type City_PhoneNumberDescription_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type City_PhoneNumber_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type City_Timezone_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type City_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type City_Where = {
  AND?: InputMaybe<Array<InputMaybe<City_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<City_Where_Or>>>;
  createdAt?: InputMaybe<City_CreatedAt_Operator>;
  id?: InputMaybe<City_Id_Operator>;
  idString?: InputMaybe<City_IdString_Operator>;
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
  timezone?: InputMaybe<City_Timezone_Operator>;
  updatedAt?: InputMaybe<City_UpdatedAt_Operator>;
};

export type City_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<City_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<City_Where_Or>>>;
  createdAt?: InputMaybe<City_CreatedAt_Operator>;
  id?: InputMaybe<City_Id_Operator>;
  idString?: InputMaybe<City_IdString_Operator>;
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
  timezone?: InputMaybe<City_Timezone_Operator>;
  updatedAt?: InputMaybe<City_UpdatedAt_Operator>;
};

export type City_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<City_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<City_Where_Or>>>;
  createdAt?: InputMaybe<City_CreatedAt_Operator>;
  id?: InputMaybe<City_Id_Operator>;
  idString?: InputMaybe<City_IdString_Operator>;
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
  timezone?: InputMaybe<City_Timezone_Operator>;
  updatedAt?: InputMaybe<City_UpdatedAt_Operator>;
};

export type DateStruct = {
  __typename?: 'DateStruct';
  day?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
};

export type FallbackPublication = {
  __typename?: 'FallbackPublication';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  quote?: Maybe<Quote>;
  topic?: Maybe<Topic>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type FallbackPublicationsDocAccessFields = {
  __typename?: 'FallbackPublicationsDocAccessFields';
  createdAt?: Maybe<FallbackPublicationsDocAccessFields_CreatedAt>;
  quote?: Maybe<FallbackPublicationsDocAccessFields_Quote>;
  topic?: Maybe<FallbackPublicationsDocAccessFields_Topic>;
  updatedAt?: Maybe<FallbackPublicationsDocAccessFields_UpdatedAt>;
};

export type FallbackPublicationsDocAccessFields_CreatedAt = {
  __typename?: 'FallbackPublicationsDocAccessFields_createdAt';
  create?: Maybe<FallbackPublicationsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<FallbackPublicationsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<FallbackPublicationsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<FallbackPublicationsDocAccessFields_CreatedAt_Update>;
};

export type FallbackPublicationsDocAccessFields_CreatedAt_Create = {
  __typename?: 'FallbackPublicationsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'FallbackPublicationsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_CreatedAt_Read = {
  __typename?: 'FallbackPublicationsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_CreatedAt_Update = {
  __typename?: 'FallbackPublicationsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Quote = {
  __typename?: 'FallbackPublicationsDocAccessFields_quote';
  create?: Maybe<FallbackPublicationsDocAccessFields_Quote_Create>;
  delete?: Maybe<FallbackPublicationsDocAccessFields_Quote_Delete>;
  read?: Maybe<FallbackPublicationsDocAccessFields_Quote_Read>;
  update?: Maybe<FallbackPublicationsDocAccessFields_Quote_Update>;
};

export type FallbackPublicationsDocAccessFields_Quote_Create = {
  __typename?: 'FallbackPublicationsDocAccessFields_quote_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Quote_Delete = {
  __typename?: 'FallbackPublicationsDocAccessFields_quote_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Quote_Read = {
  __typename?: 'FallbackPublicationsDocAccessFields_quote_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Quote_Update = {
  __typename?: 'FallbackPublicationsDocAccessFields_quote_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Topic = {
  __typename?: 'FallbackPublicationsDocAccessFields_topic';
  create?: Maybe<FallbackPublicationsDocAccessFields_Topic_Create>;
  delete?: Maybe<FallbackPublicationsDocAccessFields_Topic_Delete>;
  read?: Maybe<FallbackPublicationsDocAccessFields_Topic_Read>;
  update?: Maybe<FallbackPublicationsDocAccessFields_Topic_Update>;
};

export type FallbackPublicationsDocAccessFields_Topic_Create = {
  __typename?: 'FallbackPublicationsDocAccessFields_topic_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Topic_Delete = {
  __typename?: 'FallbackPublicationsDocAccessFields_topic_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Topic_Read = {
  __typename?: 'FallbackPublicationsDocAccessFields_topic_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_Topic_Update = {
  __typename?: 'FallbackPublicationsDocAccessFields_topic_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_UpdatedAt = {
  __typename?: 'FallbackPublicationsDocAccessFields_updatedAt';
  create?: Maybe<FallbackPublicationsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<FallbackPublicationsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<FallbackPublicationsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<FallbackPublicationsDocAccessFields_UpdatedAt_Update>;
};

export type FallbackPublicationsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'FallbackPublicationsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'FallbackPublicationsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'FallbackPublicationsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'FallbackPublicationsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields = {
  __typename?: 'FallbackPublicationsFields';
  createdAt?: Maybe<FallbackPublicationsFields_CreatedAt>;
  quote?: Maybe<FallbackPublicationsFields_Quote>;
  topic?: Maybe<FallbackPublicationsFields_Topic>;
  updatedAt?: Maybe<FallbackPublicationsFields_UpdatedAt>;
};

export type FallbackPublicationsFields_CreatedAt = {
  __typename?: 'FallbackPublicationsFields_createdAt';
  create?: Maybe<FallbackPublicationsFields_CreatedAt_Create>;
  delete?: Maybe<FallbackPublicationsFields_CreatedAt_Delete>;
  read?: Maybe<FallbackPublicationsFields_CreatedAt_Read>;
  update?: Maybe<FallbackPublicationsFields_CreatedAt_Update>;
};

export type FallbackPublicationsFields_CreatedAt_Create = {
  __typename?: 'FallbackPublicationsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_CreatedAt_Delete = {
  __typename?: 'FallbackPublicationsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_CreatedAt_Read = {
  __typename?: 'FallbackPublicationsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_CreatedAt_Update = {
  __typename?: 'FallbackPublicationsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Quote = {
  __typename?: 'FallbackPublicationsFields_quote';
  create?: Maybe<FallbackPublicationsFields_Quote_Create>;
  delete?: Maybe<FallbackPublicationsFields_Quote_Delete>;
  read?: Maybe<FallbackPublicationsFields_Quote_Read>;
  update?: Maybe<FallbackPublicationsFields_Quote_Update>;
};

export type FallbackPublicationsFields_Quote_Create = {
  __typename?: 'FallbackPublicationsFields_quote_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Quote_Delete = {
  __typename?: 'FallbackPublicationsFields_quote_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Quote_Read = {
  __typename?: 'FallbackPublicationsFields_quote_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Quote_Update = {
  __typename?: 'FallbackPublicationsFields_quote_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Topic = {
  __typename?: 'FallbackPublicationsFields_topic';
  create?: Maybe<FallbackPublicationsFields_Topic_Create>;
  delete?: Maybe<FallbackPublicationsFields_Topic_Delete>;
  read?: Maybe<FallbackPublicationsFields_Topic_Read>;
  update?: Maybe<FallbackPublicationsFields_Topic_Update>;
};

export type FallbackPublicationsFields_Topic_Create = {
  __typename?: 'FallbackPublicationsFields_topic_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Topic_Delete = {
  __typename?: 'FallbackPublicationsFields_topic_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Topic_Read = {
  __typename?: 'FallbackPublicationsFields_topic_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_Topic_Update = {
  __typename?: 'FallbackPublicationsFields_topic_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_UpdatedAt = {
  __typename?: 'FallbackPublicationsFields_updatedAt';
  create?: Maybe<FallbackPublicationsFields_UpdatedAt_Create>;
  delete?: Maybe<FallbackPublicationsFields_UpdatedAt_Delete>;
  read?: Maybe<FallbackPublicationsFields_UpdatedAt_Read>;
  update?: Maybe<FallbackPublicationsFields_UpdatedAt_Update>;
};

export type FallbackPublicationsFields_UpdatedAt_Create = {
  __typename?: 'FallbackPublicationsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_UpdatedAt_Delete = {
  __typename?: 'FallbackPublicationsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_UpdatedAt_Read = {
  __typename?: 'FallbackPublicationsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsFields_UpdatedAt_Update = {
  __typename?: 'FallbackPublicationsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type FallbackPublicationsReadAccess = {
  __typename?: 'FallbackPublicationsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type FallbackPublicationsReadDocAccess = {
  __typename?: 'FallbackPublicationsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type FallbackPublicationsUpdateAccess = {
  __typename?: 'FallbackPublicationsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type FallbackPublicationsUpdateDocAccess = {
  __typename?: 'FallbackPublicationsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type Location = {
  __typename?: 'Location';
  apartmentOrOffice?: Maybe<Scalars['String']['output']>;
  city: City;
  comment?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  entrance?: Maybe<Scalars['String']['output']>;
  floor?: Maybe<Scalars['String']['output']>;
  house: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  intercomCode?: Maybe<Scalars['String']['output']>;
  street: Scalars['String']['output'];
  supportGroups?: Maybe<Location_SupportGroups>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};


export type LocationSupportGroupsArgs = {
  count?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<SupportGroup_Where>;
};

export type Location_SupportGroups = {
  __typename?: 'Location_SupportGroups';
  docs: Array<SupportGroup>;
  hasNextPage: Scalars['Boolean']['output'];
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type Location_ApartmentOrOffice_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_City_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  equals?: InputMaybe<Scalars['JSON']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  not_equals?: InputMaybe<Scalars['JSON']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
};

export type Location_Comment_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Location_Entrance_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_Floor_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_House_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type Location_IntercomCode_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_Street_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Location_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Location_Where = {
  AND?: InputMaybe<Array<InputMaybe<Location_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Location_Where_Or>>>;
  apartmentOrOffice?: InputMaybe<Location_ApartmentOrOffice_Operator>;
  city?: InputMaybe<Location_City_Operator>;
  comment?: InputMaybe<Location_Comment_Operator>;
  createdAt?: InputMaybe<Location_CreatedAt_Operator>;
  entrance?: InputMaybe<Location_Entrance_Operator>;
  floor?: InputMaybe<Location_Floor_Operator>;
  house?: InputMaybe<Location_House_Operator>;
  id?: InputMaybe<Location_Id_Operator>;
  intercomCode?: InputMaybe<Location_IntercomCode_Operator>;
  street?: InputMaybe<Location_Street_Operator>;
  updatedAt?: InputMaybe<Location_UpdatedAt_Operator>;
};

export type Location_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<Location_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Location_Where_Or>>>;
  apartmentOrOffice?: InputMaybe<Location_ApartmentOrOffice_Operator>;
  city?: InputMaybe<Location_City_Operator>;
  comment?: InputMaybe<Location_Comment_Operator>;
  createdAt?: InputMaybe<Location_CreatedAt_Operator>;
  entrance?: InputMaybe<Location_Entrance_Operator>;
  floor?: InputMaybe<Location_Floor_Operator>;
  house?: InputMaybe<Location_House_Operator>;
  id?: InputMaybe<Location_Id_Operator>;
  intercomCode?: InputMaybe<Location_IntercomCode_Operator>;
  street?: InputMaybe<Location_Street_Operator>;
  updatedAt?: InputMaybe<Location_UpdatedAt_Operator>;
};

export type Location_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<Location_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Location_Where_Or>>>;
  apartmentOrOffice?: InputMaybe<Location_ApartmentOrOffice_Operator>;
  city?: InputMaybe<Location_City_Operator>;
  comment?: InputMaybe<Location_Comment_Operator>;
  createdAt?: InputMaybe<Location_CreatedAt_Operator>;
  entrance?: InputMaybe<Location_Entrance_Operator>;
  floor?: InputMaybe<Location_Floor_Operator>;
  house?: InputMaybe<Location_House_Operator>;
  id?: InputMaybe<Location_Id_Operator>;
  intercomCode?: InputMaybe<Location_IntercomCode_Operator>;
  street?: InputMaybe<Location_Street_Operator>;
  updatedAt?: InputMaybe<Location_UpdatedAt_Operator>;
};

export type Locations = {
  __typename?: 'Locations';
  docs: Array<Location>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type LocationsCreateAccess = {
  __typename?: 'LocationsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsCreateDocAccess = {
  __typename?: 'LocationsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsDeleteAccess = {
  __typename?: 'LocationsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsDeleteDocAccess = {
  __typename?: 'LocationsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsDocAccessFields = {
  __typename?: 'LocationsDocAccessFields';
  apartmentOrOffice?: Maybe<LocationsDocAccessFields_ApartmentOrOffice>;
  city?: Maybe<LocationsDocAccessFields_City>;
  comment?: Maybe<LocationsDocAccessFields_Comment>;
  createdAt?: Maybe<LocationsDocAccessFields_CreatedAt>;
  entrance?: Maybe<LocationsDocAccessFields_Entrance>;
  floor?: Maybe<LocationsDocAccessFields_Floor>;
  house?: Maybe<LocationsDocAccessFields_House>;
  intercomCode?: Maybe<LocationsDocAccessFields_IntercomCode>;
  street?: Maybe<LocationsDocAccessFields_Street>;
  supportGroups?: Maybe<LocationsDocAccessFields_SupportGroups>;
  updatedAt?: Maybe<LocationsDocAccessFields_UpdatedAt>;
};

export type LocationsDocAccessFields_ApartmentOrOffice = {
  __typename?: 'LocationsDocAccessFields_apartmentOrOffice';
  create?: Maybe<LocationsDocAccessFields_ApartmentOrOffice_Create>;
  delete?: Maybe<LocationsDocAccessFields_ApartmentOrOffice_Delete>;
  read?: Maybe<LocationsDocAccessFields_ApartmentOrOffice_Read>;
  update?: Maybe<LocationsDocAccessFields_ApartmentOrOffice_Update>;
};

export type LocationsDocAccessFields_ApartmentOrOffice_Create = {
  __typename?: 'LocationsDocAccessFields_apartmentOrOffice_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_ApartmentOrOffice_Delete = {
  __typename?: 'LocationsDocAccessFields_apartmentOrOffice_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_ApartmentOrOffice_Read = {
  __typename?: 'LocationsDocAccessFields_apartmentOrOffice_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_ApartmentOrOffice_Update = {
  __typename?: 'LocationsDocAccessFields_apartmentOrOffice_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_City = {
  __typename?: 'LocationsDocAccessFields_city';
  create?: Maybe<LocationsDocAccessFields_City_Create>;
  delete?: Maybe<LocationsDocAccessFields_City_Delete>;
  read?: Maybe<LocationsDocAccessFields_City_Read>;
  update?: Maybe<LocationsDocAccessFields_City_Update>;
};

export type LocationsDocAccessFields_City_Create = {
  __typename?: 'LocationsDocAccessFields_city_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_City_Delete = {
  __typename?: 'LocationsDocAccessFields_city_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_City_Read = {
  __typename?: 'LocationsDocAccessFields_city_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_City_Update = {
  __typename?: 'LocationsDocAccessFields_city_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Comment = {
  __typename?: 'LocationsDocAccessFields_comment';
  create?: Maybe<LocationsDocAccessFields_Comment_Create>;
  delete?: Maybe<LocationsDocAccessFields_Comment_Delete>;
  read?: Maybe<LocationsDocAccessFields_Comment_Read>;
  update?: Maybe<LocationsDocAccessFields_Comment_Update>;
};

export type LocationsDocAccessFields_Comment_Create = {
  __typename?: 'LocationsDocAccessFields_comment_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Comment_Delete = {
  __typename?: 'LocationsDocAccessFields_comment_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Comment_Read = {
  __typename?: 'LocationsDocAccessFields_comment_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Comment_Update = {
  __typename?: 'LocationsDocAccessFields_comment_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_CreatedAt = {
  __typename?: 'LocationsDocAccessFields_createdAt';
  create?: Maybe<LocationsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<LocationsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<LocationsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<LocationsDocAccessFields_CreatedAt_Update>;
};

export type LocationsDocAccessFields_CreatedAt_Create = {
  __typename?: 'LocationsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'LocationsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_CreatedAt_Read = {
  __typename?: 'LocationsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_CreatedAt_Update = {
  __typename?: 'LocationsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Entrance = {
  __typename?: 'LocationsDocAccessFields_entrance';
  create?: Maybe<LocationsDocAccessFields_Entrance_Create>;
  delete?: Maybe<LocationsDocAccessFields_Entrance_Delete>;
  read?: Maybe<LocationsDocAccessFields_Entrance_Read>;
  update?: Maybe<LocationsDocAccessFields_Entrance_Update>;
};

export type LocationsDocAccessFields_Entrance_Create = {
  __typename?: 'LocationsDocAccessFields_entrance_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Entrance_Delete = {
  __typename?: 'LocationsDocAccessFields_entrance_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Entrance_Read = {
  __typename?: 'LocationsDocAccessFields_entrance_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Entrance_Update = {
  __typename?: 'LocationsDocAccessFields_entrance_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Floor = {
  __typename?: 'LocationsDocAccessFields_floor';
  create?: Maybe<LocationsDocAccessFields_Floor_Create>;
  delete?: Maybe<LocationsDocAccessFields_Floor_Delete>;
  read?: Maybe<LocationsDocAccessFields_Floor_Read>;
  update?: Maybe<LocationsDocAccessFields_Floor_Update>;
};

export type LocationsDocAccessFields_Floor_Create = {
  __typename?: 'LocationsDocAccessFields_floor_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Floor_Delete = {
  __typename?: 'LocationsDocAccessFields_floor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Floor_Read = {
  __typename?: 'LocationsDocAccessFields_floor_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Floor_Update = {
  __typename?: 'LocationsDocAccessFields_floor_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_House = {
  __typename?: 'LocationsDocAccessFields_house';
  create?: Maybe<LocationsDocAccessFields_House_Create>;
  delete?: Maybe<LocationsDocAccessFields_House_Delete>;
  read?: Maybe<LocationsDocAccessFields_House_Read>;
  update?: Maybe<LocationsDocAccessFields_House_Update>;
};

export type LocationsDocAccessFields_House_Create = {
  __typename?: 'LocationsDocAccessFields_house_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_House_Delete = {
  __typename?: 'LocationsDocAccessFields_house_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_House_Read = {
  __typename?: 'LocationsDocAccessFields_house_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_House_Update = {
  __typename?: 'LocationsDocAccessFields_house_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_IntercomCode = {
  __typename?: 'LocationsDocAccessFields_intercomCode';
  create?: Maybe<LocationsDocAccessFields_IntercomCode_Create>;
  delete?: Maybe<LocationsDocAccessFields_IntercomCode_Delete>;
  read?: Maybe<LocationsDocAccessFields_IntercomCode_Read>;
  update?: Maybe<LocationsDocAccessFields_IntercomCode_Update>;
};

export type LocationsDocAccessFields_IntercomCode_Create = {
  __typename?: 'LocationsDocAccessFields_intercomCode_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_IntercomCode_Delete = {
  __typename?: 'LocationsDocAccessFields_intercomCode_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_IntercomCode_Read = {
  __typename?: 'LocationsDocAccessFields_intercomCode_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_IntercomCode_Update = {
  __typename?: 'LocationsDocAccessFields_intercomCode_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Street = {
  __typename?: 'LocationsDocAccessFields_street';
  create?: Maybe<LocationsDocAccessFields_Street_Create>;
  delete?: Maybe<LocationsDocAccessFields_Street_Delete>;
  read?: Maybe<LocationsDocAccessFields_Street_Read>;
  update?: Maybe<LocationsDocAccessFields_Street_Update>;
};

export type LocationsDocAccessFields_Street_Create = {
  __typename?: 'LocationsDocAccessFields_street_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Street_Delete = {
  __typename?: 'LocationsDocAccessFields_street_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Street_Read = {
  __typename?: 'LocationsDocAccessFields_street_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_Street_Update = {
  __typename?: 'LocationsDocAccessFields_street_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_SupportGroups = {
  __typename?: 'LocationsDocAccessFields_supportGroups';
  create?: Maybe<LocationsDocAccessFields_SupportGroups_Create>;
  delete?: Maybe<LocationsDocAccessFields_SupportGroups_Delete>;
  read?: Maybe<LocationsDocAccessFields_SupportGroups_Read>;
  update?: Maybe<LocationsDocAccessFields_SupportGroups_Update>;
};

export type LocationsDocAccessFields_SupportGroups_Create = {
  __typename?: 'LocationsDocAccessFields_supportGroups_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_SupportGroups_Delete = {
  __typename?: 'LocationsDocAccessFields_supportGroups_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_SupportGroups_Read = {
  __typename?: 'LocationsDocAccessFields_supportGroups_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_SupportGroups_Update = {
  __typename?: 'LocationsDocAccessFields_supportGroups_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_UpdatedAt = {
  __typename?: 'LocationsDocAccessFields_updatedAt';
  create?: Maybe<LocationsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<LocationsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<LocationsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<LocationsDocAccessFields_UpdatedAt_Update>;
};

export type LocationsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'LocationsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'LocationsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'LocationsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'LocationsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields = {
  __typename?: 'LocationsFields';
  apartmentOrOffice?: Maybe<LocationsFields_ApartmentOrOffice>;
  city?: Maybe<LocationsFields_City>;
  comment?: Maybe<LocationsFields_Comment>;
  createdAt?: Maybe<LocationsFields_CreatedAt>;
  entrance?: Maybe<LocationsFields_Entrance>;
  floor?: Maybe<LocationsFields_Floor>;
  house?: Maybe<LocationsFields_House>;
  intercomCode?: Maybe<LocationsFields_IntercomCode>;
  street?: Maybe<LocationsFields_Street>;
  supportGroups?: Maybe<LocationsFields_SupportGroups>;
  updatedAt?: Maybe<LocationsFields_UpdatedAt>;
};

export type LocationsFields_ApartmentOrOffice = {
  __typename?: 'LocationsFields_apartmentOrOffice';
  create?: Maybe<LocationsFields_ApartmentOrOffice_Create>;
  delete?: Maybe<LocationsFields_ApartmentOrOffice_Delete>;
  read?: Maybe<LocationsFields_ApartmentOrOffice_Read>;
  update?: Maybe<LocationsFields_ApartmentOrOffice_Update>;
};

export type LocationsFields_ApartmentOrOffice_Create = {
  __typename?: 'LocationsFields_apartmentOrOffice_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_ApartmentOrOffice_Delete = {
  __typename?: 'LocationsFields_apartmentOrOffice_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_ApartmentOrOffice_Read = {
  __typename?: 'LocationsFields_apartmentOrOffice_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_ApartmentOrOffice_Update = {
  __typename?: 'LocationsFields_apartmentOrOffice_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_City = {
  __typename?: 'LocationsFields_city';
  create?: Maybe<LocationsFields_City_Create>;
  delete?: Maybe<LocationsFields_City_Delete>;
  read?: Maybe<LocationsFields_City_Read>;
  update?: Maybe<LocationsFields_City_Update>;
};

export type LocationsFields_City_Create = {
  __typename?: 'LocationsFields_city_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_City_Delete = {
  __typename?: 'LocationsFields_city_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_City_Read = {
  __typename?: 'LocationsFields_city_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_City_Update = {
  __typename?: 'LocationsFields_city_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Comment = {
  __typename?: 'LocationsFields_comment';
  create?: Maybe<LocationsFields_Comment_Create>;
  delete?: Maybe<LocationsFields_Comment_Delete>;
  read?: Maybe<LocationsFields_Comment_Read>;
  update?: Maybe<LocationsFields_Comment_Update>;
};

export type LocationsFields_Comment_Create = {
  __typename?: 'LocationsFields_comment_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Comment_Delete = {
  __typename?: 'LocationsFields_comment_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Comment_Read = {
  __typename?: 'LocationsFields_comment_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Comment_Update = {
  __typename?: 'LocationsFields_comment_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_CreatedAt = {
  __typename?: 'LocationsFields_createdAt';
  create?: Maybe<LocationsFields_CreatedAt_Create>;
  delete?: Maybe<LocationsFields_CreatedAt_Delete>;
  read?: Maybe<LocationsFields_CreatedAt_Read>;
  update?: Maybe<LocationsFields_CreatedAt_Update>;
};

export type LocationsFields_CreatedAt_Create = {
  __typename?: 'LocationsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_CreatedAt_Delete = {
  __typename?: 'LocationsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_CreatedAt_Read = {
  __typename?: 'LocationsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_CreatedAt_Update = {
  __typename?: 'LocationsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Entrance = {
  __typename?: 'LocationsFields_entrance';
  create?: Maybe<LocationsFields_Entrance_Create>;
  delete?: Maybe<LocationsFields_Entrance_Delete>;
  read?: Maybe<LocationsFields_Entrance_Read>;
  update?: Maybe<LocationsFields_Entrance_Update>;
};

export type LocationsFields_Entrance_Create = {
  __typename?: 'LocationsFields_entrance_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Entrance_Delete = {
  __typename?: 'LocationsFields_entrance_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Entrance_Read = {
  __typename?: 'LocationsFields_entrance_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Entrance_Update = {
  __typename?: 'LocationsFields_entrance_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Floor = {
  __typename?: 'LocationsFields_floor';
  create?: Maybe<LocationsFields_Floor_Create>;
  delete?: Maybe<LocationsFields_Floor_Delete>;
  read?: Maybe<LocationsFields_Floor_Read>;
  update?: Maybe<LocationsFields_Floor_Update>;
};

export type LocationsFields_Floor_Create = {
  __typename?: 'LocationsFields_floor_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Floor_Delete = {
  __typename?: 'LocationsFields_floor_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Floor_Read = {
  __typename?: 'LocationsFields_floor_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Floor_Update = {
  __typename?: 'LocationsFields_floor_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_House = {
  __typename?: 'LocationsFields_house';
  create?: Maybe<LocationsFields_House_Create>;
  delete?: Maybe<LocationsFields_House_Delete>;
  read?: Maybe<LocationsFields_House_Read>;
  update?: Maybe<LocationsFields_House_Update>;
};

export type LocationsFields_House_Create = {
  __typename?: 'LocationsFields_house_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_House_Delete = {
  __typename?: 'LocationsFields_house_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_House_Read = {
  __typename?: 'LocationsFields_house_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_House_Update = {
  __typename?: 'LocationsFields_house_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_IntercomCode = {
  __typename?: 'LocationsFields_intercomCode';
  create?: Maybe<LocationsFields_IntercomCode_Create>;
  delete?: Maybe<LocationsFields_IntercomCode_Delete>;
  read?: Maybe<LocationsFields_IntercomCode_Read>;
  update?: Maybe<LocationsFields_IntercomCode_Update>;
};

export type LocationsFields_IntercomCode_Create = {
  __typename?: 'LocationsFields_intercomCode_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_IntercomCode_Delete = {
  __typename?: 'LocationsFields_intercomCode_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_IntercomCode_Read = {
  __typename?: 'LocationsFields_intercomCode_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_IntercomCode_Update = {
  __typename?: 'LocationsFields_intercomCode_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Street = {
  __typename?: 'LocationsFields_street';
  create?: Maybe<LocationsFields_Street_Create>;
  delete?: Maybe<LocationsFields_Street_Delete>;
  read?: Maybe<LocationsFields_Street_Read>;
  update?: Maybe<LocationsFields_Street_Update>;
};

export type LocationsFields_Street_Create = {
  __typename?: 'LocationsFields_street_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Street_Delete = {
  __typename?: 'LocationsFields_street_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Street_Read = {
  __typename?: 'LocationsFields_street_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_Street_Update = {
  __typename?: 'LocationsFields_street_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_SupportGroups = {
  __typename?: 'LocationsFields_supportGroups';
  create?: Maybe<LocationsFields_SupportGroups_Create>;
  delete?: Maybe<LocationsFields_SupportGroups_Delete>;
  read?: Maybe<LocationsFields_SupportGroups_Read>;
  update?: Maybe<LocationsFields_SupportGroups_Update>;
};

export type LocationsFields_SupportGroups_Create = {
  __typename?: 'LocationsFields_supportGroups_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_SupportGroups_Delete = {
  __typename?: 'LocationsFields_supportGroups_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_SupportGroups_Read = {
  __typename?: 'LocationsFields_supportGroups_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_SupportGroups_Update = {
  __typename?: 'LocationsFields_supportGroups_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_UpdatedAt = {
  __typename?: 'LocationsFields_updatedAt';
  create?: Maybe<LocationsFields_UpdatedAt_Create>;
  delete?: Maybe<LocationsFields_UpdatedAt_Delete>;
  read?: Maybe<LocationsFields_UpdatedAt_Read>;
  update?: Maybe<LocationsFields_UpdatedAt_Update>;
};

export type LocationsFields_UpdatedAt_Create = {
  __typename?: 'LocationsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_UpdatedAt_Delete = {
  __typename?: 'LocationsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_UpdatedAt_Read = {
  __typename?: 'LocationsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type LocationsFields_UpdatedAt_Update = {
  __typename?: 'LocationsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type LocationsReadAccess = {
  __typename?: 'LocationsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsReadDocAccess = {
  __typename?: 'LocationsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsUpdateAccess = {
  __typename?: 'LocationsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type LocationsUpdateDocAccess = {
  __typename?: 'LocationsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createCard?: Maybe<Card>;
  createCity?: Maybe<City>;
  createLocation?: Maybe<Location>;
  createPayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  createPayloadPreference?: Maybe<PayloadPreference>;
  createQuote?: Maybe<Quote>;
  createSupportGroup?: Maybe<SupportGroup>;
  createSupportGroupEvent?: Maybe<SupportGroupEvent>;
  createTopic?: Maybe<Topic>;
  createUser?: Maybe<User>;
  deleteCard?: Maybe<Card>;
  deleteCity?: Maybe<City>;
  deleteLocation?: Maybe<Location>;
  deletePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  deletePayloadPreference?: Maybe<PayloadPreference>;
  deleteQuote?: Maybe<Quote>;
  deleteSupportGroup?: Maybe<SupportGroup>;
  deleteSupportGroupEvent?: Maybe<SupportGroupEvent>;
  deleteTopic?: Maybe<Topic>;
  deleteUser?: Maybe<User>;
  duplicateCard?: Maybe<Card>;
  duplicateCity?: Maybe<City>;
  duplicateLocation?: Maybe<Location>;
  duplicatePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  duplicatePayloadPreference?: Maybe<PayloadPreference>;
  duplicateQuote?: Maybe<Quote>;
  duplicateSupportGroup?: Maybe<SupportGroup>;
  duplicateSupportGroupEvent?: Maybe<SupportGroupEvent>;
  duplicateTopic?: Maybe<Topic>;
  forgotPasswordUser: Scalars['Boolean']['output'];
  loginUser?: Maybe<UsersLoginResult>;
  logoutUser?: Maybe<Scalars['String']['output']>;
  refreshTokenUser?: Maybe<UsersRefreshedUser>;
  resetPasswordUser?: Maybe<UsersResetPassword>;
  unlockUser: Scalars['Boolean']['output'];
  updateCard?: Maybe<Card>;
  updateCardSet?: Maybe<CardSet>;
  updateCity?: Maybe<City>;
  updateFallbackPublication?: Maybe<FallbackPublication>;
  updateLocation?: Maybe<Location>;
  updatePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  updatePayloadPreference?: Maybe<PayloadPreference>;
  updateQuote?: Maybe<Quote>;
  updateSupportGroup?: Maybe<SupportGroup>;
  updateSupportGroupEvent?: Maybe<SupportGroupEvent>;
  updateTopic?: Maybe<Topic>;
  updateUser?: Maybe<User>;
  verifyEmailUser?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationCreateCardArgs = {
  data: MutationCardInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateCityArgs = {
  data: MutationCityInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateLocationArgs = {
  data: MutationLocationInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreatePayloadLockedDocumentArgs = {
  data: MutationPayloadLockedDocumentInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreatePayloadPreferenceArgs = {
  data: MutationPayloadPreferenceInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateQuoteArgs = {
  data: MutationQuoteInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateSupportGroupArgs = {
  data: MutationSupportGroupInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateSupportGroupEventArgs = {
  data: MutationSupportGroupEventInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateTopicArgs = {
  data: MutationTopicInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCreateUserArgs = {
  data: MutationUserInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteCardArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteCityArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteLocationArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeletePayloadLockedDocumentArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeletePayloadPreferenceArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteQuoteArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteSupportGroupArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteSupportGroupEventArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteTopicArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeleteUserArgs = {
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDuplicateCardArgs = {
  data: MutationCardInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateCityArgs = {
  data: MutationCityInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateLocationArgs = {
  data: MutationLocationInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicatePayloadLockedDocumentArgs = {
  data: MutationPayloadLockedDocumentInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicatePayloadPreferenceArgs = {
  data: MutationPayloadPreferenceInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateQuoteArgs = {
  data: MutationQuoteInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateSupportGroupArgs = {
  data: MutationSupportGroupInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateSupportGroupEventArgs = {
  data: MutationSupportGroupEventInput;
  id: Scalars['Int']['input'];
};


export type MutationDuplicateTopicArgs = {
  data: MutationTopicInput;
  id: Scalars['Int']['input'];
};


export type MutationForgotPasswordUserArgs = {
  disableEmail?: InputMaybe<Scalars['Boolean']['input']>;
  email: Scalars['String']['input'];
  expiration?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationLoginUserArgs = {
  email: Scalars['String']['input'];
  password?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLogoutUserArgs = {
  allSessions?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationResetPasswordUserArgs = {
  password?: InputMaybe<Scalars['String']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnlockUserArgs = {
  email: Scalars['String']['input'];
};


export type MutationUpdateCardArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationCardUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateCardSetArgs = {
  data: MutationCardSetInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateCityArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationCityUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateFallbackPublicationArgs = {
  data: MutationFallbackPublicationInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateLocationArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationLocationUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdatePayloadLockedDocumentArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationPayloadLockedDocumentUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdatePayloadPreferenceArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationPayloadPreferenceUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateQuoteArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationQuoteUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateSupportGroupArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationSupportGroupUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateSupportGroupEventArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationSupportGroupEventUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateTopicArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationTopicUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationUpdateUserArgs = {
  autosave?: InputMaybe<Scalars['Boolean']['input']>;
  data: MutationUserUpdateInput;
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationVerifyEmailUserArgs = {
  token?: InputMaybe<Scalars['String']['input']>;
};

export type PayloadLockedDocument = {
  __typename?: 'PayloadLockedDocument';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  document?: Maybe<PayloadLockedDocument_Document_Relationship>;
  globalSlug?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user: PayloadLockedDocument_User_Relationship;
};

export type PayloadLockedDocumentUpdate_DocumentRelationshipInput = {
  relationTo?: InputMaybe<PayloadLockedDocumentUpdate_DocumentRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocumentUpdate_DocumentRelationshipInputRelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Locations = 'locations',
  Quotes = 'quotes',
  SupportGroupEvents = 'supportGroupEvents',
  SupportGroups = 'supportGroups',
  Topics = 'topics',
  Users = 'users'
}

export type PayloadLockedDocumentUpdate_UserRelationshipInput = {
  relationTo?: InputMaybe<PayloadLockedDocumentUpdate_UserRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocumentUpdate_UserRelationshipInputRelationTo {
  Users = 'users'
}

export type PayloadLockedDocument_Document = Card | City | Location | Quote | SupportGroup | SupportGroupEvent | Topic | User;

export type PayloadLockedDocument_DocumentRelationshipInput = {
  relationTo?: InputMaybe<PayloadLockedDocument_DocumentRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocument_DocumentRelationshipInputRelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Locations = 'locations',
  Quotes = 'quotes',
  SupportGroupEvents = 'supportGroupEvents',
  SupportGroups = 'supportGroups',
  Topics = 'topics',
  Users = 'users'
}

export enum PayloadLockedDocument_Document_RelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Locations = 'locations',
  Quotes = 'quotes',
  SupportGroupEvents = 'supportGroupEvents',
  SupportGroups = 'supportGroups',
  Topics = 'topics',
  Users = 'users'
}

export type PayloadLockedDocument_Document_Relationship = {
  __typename?: 'PayloadLockedDocument_Document_Relationship';
  relationTo?: Maybe<PayloadLockedDocument_Document_RelationTo>;
  value?: Maybe<PayloadLockedDocument_Document>;
};

export type PayloadLockedDocument_User = User;

export type PayloadLockedDocument_UserRelationshipInput = {
  relationTo?: InputMaybe<PayloadLockedDocument_UserRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocument_UserRelationshipInputRelationTo {
  Users = 'users'
}

export enum PayloadLockedDocument_User_RelationTo {
  Users = 'users'
}

export type PayloadLockedDocument_User_Relationship = {
  __typename?: 'PayloadLockedDocument_User_Relationship';
  relationTo?: Maybe<PayloadLockedDocument_User_RelationTo>;
  value?: Maybe<PayloadLockedDocument_User>;
};

export type PayloadLockedDocument_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayloadLockedDocument_Document_Relation = {
  relationTo?: InputMaybe<PayloadLockedDocument_Document_Relation_RelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocument_Document_Relation_RelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Locations = 'locations',
  Quotes = 'quotes',
  SupportGroupEvents = 'supportGroupEvents',
  SupportGroups = 'supportGroups',
  Topics = 'topics',
  Users = 'users'
}

export type PayloadLockedDocument_GlobalSlug_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type PayloadLockedDocument_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type PayloadLockedDocument_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayloadLockedDocument_User_Relation = {
  relationTo?: InputMaybe<PayloadLockedDocument_User_Relation_RelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocument_User_Relation_RelationTo {
  Users = 'users'
}

export type PayloadLockedDocument_Where = {
  AND?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_Or>>>;
  createdAt?: InputMaybe<PayloadLockedDocument_CreatedAt_Operator>;
  document?: InputMaybe<PayloadLockedDocument_Document_Relation>;
  globalSlug?: InputMaybe<PayloadLockedDocument_GlobalSlug_Operator>;
  id?: InputMaybe<PayloadLockedDocument_Id_Operator>;
  updatedAt?: InputMaybe<PayloadLockedDocument_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadLockedDocument_User_Relation>;
};

export type PayloadLockedDocument_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_Or>>>;
  createdAt?: InputMaybe<PayloadLockedDocument_CreatedAt_Operator>;
  document?: InputMaybe<PayloadLockedDocument_Document_Relation>;
  globalSlug?: InputMaybe<PayloadLockedDocument_GlobalSlug_Operator>;
  id?: InputMaybe<PayloadLockedDocument_Id_Operator>;
  updatedAt?: InputMaybe<PayloadLockedDocument_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadLockedDocument_User_Relation>;
};

export type PayloadLockedDocument_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadLockedDocument_Where_Or>>>;
  createdAt?: InputMaybe<PayloadLockedDocument_CreatedAt_Operator>;
  document?: InputMaybe<PayloadLockedDocument_Document_Relation>;
  globalSlug?: InputMaybe<PayloadLockedDocument_GlobalSlug_Operator>;
  id?: InputMaybe<PayloadLockedDocument_Id_Operator>;
  updatedAt?: InputMaybe<PayloadLockedDocument_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadLockedDocument_User_Relation>;
};

export type PayloadLockedDocuments = {
  __typename?: 'PayloadLockedDocuments';
  docs: Array<PayloadLockedDocument>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type PayloadLockedDocumentsCreateAccess = {
  __typename?: 'PayloadLockedDocumentsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsCreateDocAccess = {
  __typename?: 'PayloadLockedDocumentsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsDeleteAccess = {
  __typename?: 'PayloadLockedDocumentsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsDeleteDocAccess = {
  __typename?: 'PayloadLockedDocumentsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsDocAccessFields = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields';
  createdAt?: Maybe<PayloadLockedDocumentsDocAccessFields_CreatedAt>;
  document?: Maybe<PayloadLockedDocumentsDocAccessFields_Document>;
  globalSlug?: Maybe<PayloadLockedDocumentsDocAccessFields_GlobalSlug>;
  updatedAt?: Maybe<PayloadLockedDocumentsDocAccessFields_UpdatedAt>;
  user?: Maybe<PayloadLockedDocumentsDocAccessFields_User>;
};

export type PayloadLockedDocumentsDocAccessFields_CreatedAt = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_createdAt';
  create?: Maybe<PayloadLockedDocumentsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<PayloadLockedDocumentsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<PayloadLockedDocumentsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<PayloadLockedDocumentsDocAccessFields_CreatedAt_Update>;
};

export type PayloadLockedDocumentsDocAccessFields_CreatedAt_Create = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_CreatedAt_Read = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_CreatedAt_Update = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_Document = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_document';
  create?: Maybe<PayloadLockedDocumentsDocAccessFields_Document_Create>;
  delete?: Maybe<PayloadLockedDocumentsDocAccessFields_Document_Delete>;
  read?: Maybe<PayloadLockedDocumentsDocAccessFields_Document_Read>;
  update?: Maybe<PayloadLockedDocumentsDocAccessFields_Document_Update>;
};

export type PayloadLockedDocumentsDocAccessFields_Document_Create = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_document_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_Document_Delete = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_document_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_Document_Read = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_document_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_Document_Update = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_document_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_GlobalSlug = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_globalSlug';
  create?: Maybe<PayloadLockedDocumentsDocAccessFields_GlobalSlug_Create>;
  delete?: Maybe<PayloadLockedDocumentsDocAccessFields_GlobalSlug_Delete>;
  read?: Maybe<PayloadLockedDocumentsDocAccessFields_GlobalSlug_Read>;
  update?: Maybe<PayloadLockedDocumentsDocAccessFields_GlobalSlug_Update>;
};

export type PayloadLockedDocumentsDocAccessFields_GlobalSlug_Create = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_globalSlug_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_GlobalSlug_Delete = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_globalSlug_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_GlobalSlug_Read = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_globalSlug_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_GlobalSlug_Update = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_globalSlug_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_UpdatedAt = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_updatedAt';
  create?: Maybe<PayloadLockedDocumentsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<PayloadLockedDocumentsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<PayloadLockedDocumentsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<PayloadLockedDocumentsDocAccessFields_UpdatedAt_Update>;
};

export type PayloadLockedDocumentsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_User = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_user';
  create?: Maybe<PayloadLockedDocumentsDocAccessFields_User_Create>;
  delete?: Maybe<PayloadLockedDocumentsDocAccessFields_User_Delete>;
  read?: Maybe<PayloadLockedDocumentsDocAccessFields_User_Read>;
  update?: Maybe<PayloadLockedDocumentsDocAccessFields_User_Update>;
};

export type PayloadLockedDocumentsDocAccessFields_User_Create = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_user_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_User_Delete = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_user_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_User_Read = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_user_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsDocAccessFields_User_Update = {
  __typename?: 'PayloadLockedDocumentsDocAccessFields_user_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields = {
  __typename?: 'PayloadLockedDocumentsFields';
  createdAt?: Maybe<PayloadLockedDocumentsFields_CreatedAt>;
  document?: Maybe<PayloadLockedDocumentsFields_Document>;
  globalSlug?: Maybe<PayloadLockedDocumentsFields_GlobalSlug>;
  updatedAt?: Maybe<PayloadLockedDocumentsFields_UpdatedAt>;
  user?: Maybe<PayloadLockedDocumentsFields_User>;
};

export type PayloadLockedDocumentsFields_CreatedAt = {
  __typename?: 'PayloadLockedDocumentsFields_createdAt';
  create?: Maybe<PayloadLockedDocumentsFields_CreatedAt_Create>;
  delete?: Maybe<PayloadLockedDocumentsFields_CreatedAt_Delete>;
  read?: Maybe<PayloadLockedDocumentsFields_CreatedAt_Read>;
  update?: Maybe<PayloadLockedDocumentsFields_CreatedAt_Update>;
};

export type PayloadLockedDocumentsFields_CreatedAt_Create = {
  __typename?: 'PayloadLockedDocumentsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_CreatedAt_Delete = {
  __typename?: 'PayloadLockedDocumentsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_CreatedAt_Read = {
  __typename?: 'PayloadLockedDocumentsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_CreatedAt_Update = {
  __typename?: 'PayloadLockedDocumentsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_Document = {
  __typename?: 'PayloadLockedDocumentsFields_document';
  create?: Maybe<PayloadLockedDocumentsFields_Document_Create>;
  delete?: Maybe<PayloadLockedDocumentsFields_Document_Delete>;
  read?: Maybe<PayloadLockedDocumentsFields_Document_Read>;
  update?: Maybe<PayloadLockedDocumentsFields_Document_Update>;
};

export type PayloadLockedDocumentsFields_Document_Create = {
  __typename?: 'PayloadLockedDocumentsFields_document_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_Document_Delete = {
  __typename?: 'PayloadLockedDocumentsFields_document_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_Document_Read = {
  __typename?: 'PayloadLockedDocumentsFields_document_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_Document_Update = {
  __typename?: 'PayloadLockedDocumentsFields_document_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_GlobalSlug = {
  __typename?: 'PayloadLockedDocumentsFields_globalSlug';
  create?: Maybe<PayloadLockedDocumentsFields_GlobalSlug_Create>;
  delete?: Maybe<PayloadLockedDocumentsFields_GlobalSlug_Delete>;
  read?: Maybe<PayloadLockedDocumentsFields_GlobalSlug_Read>;
  update?: Maybe<PayloadLockedDocumentsFields_GlobalSlug_Update>;
};

export type PayloadLockedDocumentsFields_GlobalSlug_Create = {
  __typename?: 'PayloadLockedDocumentsFields_globalSlug_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_GlobalSlug_Delete = {
  __typename?: 'PayloadLockedDocumentsFields_globalSlug_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_GlobalSlug_Read = {
  __typename?: 'PayloadLockedDocumentsFields_globalSlug_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_GlobalSlug_Update = {
  __typename?: 'PayloadLockedDocumentsFields_globalSlug_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_UpdatedAt = {
  __typename?: 'PayloadLockedDocumentsFields_updatedAt';
  create?: Maybe<PayloadLockedDocumentsFields_UpdatedAt_Create>;
  delete?: Maybe<PayloadLockedDocumentsFields_UpdatedAt_Delete>;
  read?: Maybe<PayloadLockedDocumentsFields_UpdatedAt_Read>;
  update?: Maybe<PayloadLockedDocumentsFields_UpdatedAt_Update>;
};

export type PayloadLockedDocumentsFields_UpdatedAt_Create = {
  __typename?: 'PayloadLockedDocumentsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_UpdatedAt_Delete = {
  __typename?: 'PayloadLockedDocumentsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_UpdatedAt_Read = {
  __typename?: 'PayloadLockedDocumentsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_UpdatedAt_Update = {
  __typename?: 'PayloadLockedDocumentsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_User = {
  __typename?: 'PayloadLockedDocumentsFields_user';
  create?: Maybe<PayloadLockedDocumentsFields_User_Create>;
  delete?: Maybe<PayloadLockedDocumentsFields_User_Delete>;
  read?: Maybe<PayloadLockedDocumentsFields_User_Read>;
  update?: Maybe<PayloadLockedDocumentsFields_User_Update>;
};

export type PayloadLockedDocumentsFields_User_Create = {
  __typename?: 'PayloadLockedDocumentsFields_user_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_User_Delete = {
  __typename?: 'PayloadLockedDocumentsFields_user_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_User_Read = {
  __typename?: 'PayloadLockedDocumentsFields_user_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsFields_User_Update = {
  __typename?: 'PayloadLockedDocumentsFields_user_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadLockedDocumentsReadAccess = {
  __typename?: 'PayloadLockedDocumentsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsReadDocAccess = {
  __typename?: 'PayloadLockedDocumentsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsUpdateAccess = {
  __typename?: 'PayloadLockedDocumentsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadLockedDocumentsUpdateDocAccess = {
  __typename?: 'PayloadLockedDocumentsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreference = {
  __typename?: 'PayloadPreference';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['Int']['output'];
  key?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user: PayloadPreference_User_Relationship;
  value?: Maybe<Scalars['JSON']['output']>;
};

export type PayloadPreferenceUpdate_UserRelationshipInput = {
  relationTo?: InputMaybe<PayloadPreferenceUpdate_UserRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadPreferenceUpdate_UserRelationshipInputRelationTo {
  Users = 'users'
}

export type PayloadPreference_User = User;

export type PayloadPreference_UserRelationshipInput = {
  relationTo?: InputMaybe<PayloadPreference_UserRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadPreference_UserRelationshipInputRelationTo {
  Users = 'users'
}

export enum PayloadPreference_User_RelationTo {
  Users = 'users'
}

export type PayloadPreference_User_Relationship = {
  __typename?: 'PayloadPreference_User_Relationship';
  relationTo?: Maybe<PayloadPreference_User_RelationTo>;
  value?: Maybe<PayloadPreference_User>;
};

export type PayloadPreference_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayloadPreference_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type PayloadPreference_Key_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type PayloadPreference_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayloadPreference_User_Relation = {
  relationTo?: InputMaybe<PayloadPreference_User_Relation_RelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadPreference_User_Relation_RelationTo {
  Users = 'users'
}

export type PayloadPreference_Value_Operator = {
  contains?: InputMaybe<Scalars['JSON']['input']>;
  equals?: InputMaybe<Scalars['JSON']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  intersects?: InputMaybe<Scalars['JSON']['input']>;
  like?: InputMaybe<Scalars['JSON']['input']>;
  not_equals?: InputMaybe<Scalars['JSON']['input']>;
  within?: InputMaybe<Scalars['JSON']['input']>;
};

export type PayloadPreference_Where = {
  AND?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_Or>>>;
  createdAt?: InputMaybe<PayloadPreference_CreatedAt_Operator>;
  id?: InputMaybe<PayloadPreference_Id_Operator>;
  key?: InputMaybe<PayloadPreference_Key_Operator>;
  updatedAt?: InputMaybe<PayloadPreference_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadPreference_User_Relation>;
  value?: InputMaybe<PayloadPreference_Value_Operator>;
};

export type PayloadPreference_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_Or>>>;
  createdAt?: InputMaybe<PayloadPreference_CreatedAt_Operator>;
  id?: InputMaybe<PayloadPreference_Id_Operator>;
  key?: InputMaybe<PayloadPreference_Key_Operator>;
  updatedAt?: InputMaybe<PayloadPreference_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadPreference_User_Relation>;
  value?: InputMaybe<PayloadPreference_Value_Operator>;
};

export type PayloadPreference_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<PayloadPreference_Where_Or>>>;
  createdAt?: InputMaybe<PayloadPreference_CreatedAt_Operator>;
  id?: InputMaybe<PayloadPreference_Id_Operator>;
  key?: InputMaybe<PayloadPreference_Key_Operator>;
  updatedAt?: InputMaybe<PayloadPreference_UpdatedAt_Operator>;
  user?: InputMaybe<PayloadPreference_User_Relation>;
  value?: InputMaybe<PayloadPreference_Value_Operator>;
};

export type PayloadPreferences = {
  __typename?: 'PayloadPreferences';
  docs: Array<PayloadPreference>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type PayloadPreferencesCreateAccess = {
  __typename?: 'PayloadPreferencesCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesCreateDocAccess = {
  __typename?: 'PayloadPreferencesCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesDeleteAccess = {
  __typename?: 'PayloadPreferencesDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesDeleteDocAccess = {
  __typename?: 'PayloadPreferencesDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesDocAccessFields = {
  __typename?: 'PayloadPreferencesDocAccessFields';
  createdAt?: Maybe<PayloadPreferencesDocAccessFields_CreatedAt>;
  key?: Maybe<PayloadPreferencesDocAccessFields_Key>;
  updatedAt?: Maybe<PayloadPreferencesDocAccessFields_UpdatedAt>;
  user?: Maybe<PayloadPreferencesDocAccessFields_User>;
  value?: Maybe<PayloadPreferencesDocAccessFields_Value>;
};

export type PayloadPreferencesDocAccessFields_CreatedAt = {
  __typename?: 'PayloadPreferencesDocAccessFields_createdAt';
  create?: Maybe<PayloadPreferencesDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<PayloadPreferencesDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<PayloadPreferencesDocAccessFields_CreatedAt_Read>;
  update?: Maybe<PayloadPreferencesDocAccessFields_CreatedAt_Update>;
};

export type PayloadPreferencesDocAccessFields_CreatedAt_Create = {
  __typename?: 'PayloadPreferencesDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_CreatedAt_Delete = {
  __typename?: 'PayloadPreferencesDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_CreatedAt_Read = {
  __typename?: 'PayloadPreferencesDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_CreatedAt_Update = {
  __typename?: 'PayloadPreferencesDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Key = {
  __typename?: 'PayloadPreferencesDocAccessFields_key';
  create?: Maybe<PayloadPreferencesDocAccessFields_Key_Create>;
  delete?: Maybe<PayloadPreferencesDocAccessFields_Key_Delete>;
  read?: Maybe<PayloadPreferencesDocAccessFields_Key_Read>;
  update?: Maybe<PayloadPreferencesDocAccessFields_Key_Update>;
};

export type PayloadPreferencesDocAccessFields_Key_Create = {
  __typename?: 'PayloadPreferencesDocAccessFields_key_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Key_Delete = {
  __typename?: 'PayloadPreferencesDocAccessFields_key_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Key_Read = {
  __typename?: 'PayloadPreferencesDocAccessFields_key_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Key_Update = {
  __typename?: 'PayloadPreferencesDocAccessFields_key_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_UpdatedAt = {
  __typename?: 'PayloadPreferencesDocAccessFields_updatedAt';
  create?: Maybe<PayloadPreferencesDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<PayloadPreferencesDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<PayloadPreferencesDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<PayloadPreferencesDocAccessFields_UpdatedAt_Update>;
};

export type PayloadPreferencesDocAccessFields_UpdatedAt_Create = {
  __typename?: 'PayloadPreferencesDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'PayloadPreferencesDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_UpdatedAt_Read = {
  __typename?: 'PayloadPreferencesDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_UpdatedAt_Update = {
  __typename?: 'PayloadPreferencesDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_User = {
  __typename?: 'PayloadPreferencesDocAccessFields_user';
  create?: Maybe<PayloadPreferencesDocAccessFields_User_Create>;
  delete?: Maybe<PayloadPreferencesDocAccessFields_User_Delete>;
  read?: Maybe<PayloadPreferencesDocAccessFields_User_Read>;
  update?: Maybe<PayloadPreferencesDocAccessFields_User_Update>;
};

export type PayloadPreferencesDocAccessFields_User_Create = {
  __typename?: 'PayloadPreferencesDocAccessFields_user_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_User_Delete = {
  __typename?: 'PayloadPreferencesDocAccessFields_user_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_User_Read = {
  __typename?: 'PayloadPreferencesDocAccessFields_user_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_User_Update = {
  __typename?: 'PayloadPreferencesDocAccessFields_user_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Value = {
  __typename?: 'PayloadPreferencesDocAccessFields_value';
  create?: Maybe<PayloadPreferencesDocAccessFields_Value_Create>;
  delete?: Maybe<PayloadPreferencesDocAccessFields_Value_Delete>;
  read?: Maybe<PayloadPreferencesDocAccessFields_Value_Read>;
  update?: Maybe<PayloadPreferencesDocAccessFields_Value_Update>;
};

export type PayloadPreferencesDocAccessFields_Value_Create = {
  __typename?: 'PayloadPreferencesDocAccessFields_value_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Value_Delete = {
  __typename?: 'PayloadPreferencesDocAccessFields_value_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Value_Read = {
  __typename?: 'PayloadPreferencesDocAccessFields_value_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesDocAccessFields_Value_Update = {
  __typename?: 'PayloadPreferencesDocAccessFields_value_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields = {
  __typename?: 'PayloadPreferencesFields';
  createdAt?: Maybe<PayloadPreferencesFields_CreatedAt>;
  key?: Maybe<PayloadPreferencesFields_Key>;
  updatedAt?: Maybe<PayloadPreferencesFields_UpdatedAt>;
  user?: Maybe<PayloadPreferencesFields_User>;
  value?: Maybe<PayloadPreferencesFields_Value>;
};

export type PayloadPreferencesFields_CreatedAt = {
  __typename?: 'PayloadPreferencesFields_createdAt';
  create?: Maybe<PayloadPreferencesFields_CreatedAt_Create>;
  delete?: Maybe<PayloadPreferencesFields_CreatedAt_Delete>;
  read?: Maybe<PayloadPreferencesFields_CreatedAt_Read>;
  update?: Maybe<PayloadPreferencesFields_CreatedAt_Update>;
};

export type PayloadPreferencesFields_CreatedAt_Create = {
  __typename?: 'PayloadPreferencesFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_CreatedAt_Delete = {
  __typename?: 'PayloadPreferencesFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_CreatedAt_Read = {
  __typename?: 'PayloadPreferencesFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_CreatedAt_Update = {
  __typename?: 'PayloadPreferencesFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Key = {
  __typename?: 'PayloadPreferencesFields_key';
  create?: Maybe<PayloadPreferencesFields_Key_Create>;
  delete?: Maybe<PayloadPreferencesFields_Key_Delete>;
  read?: Maybe<PayloadPreferencesFields_Key_Read>;
  update?: Maybe<PayloadPreferencesFields_Key_Update>;
};

export type PayloadPreferencesFields_Key_Create = {
  __typename?: 'PayloadPreferencesFields_key_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Key_Delete = {
  __typename?: 'PayloadPreferencesFields_key_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Key_Read = {
  __typename?: 'PayloadPreferencesFields_key_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Key_Update = {
  __typename?: 'PayloadPreferencesFields_key_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_UpdatedAt = {
  __typename?: 'PayloadPreferencesFields_updatedAt';
  create?: Maybe<PayloadPreferencesFields_UpdatedAt_Create>;
  delete?: Maybe<PayloadPreferencesFields_UpdatedAt_Delete>;
  read?: Maybe<PayloadPreferencesFields_UpdatedAt_Read>;
  update?: Maybe<PayloadPreferencesFields_UpdatedAt_Update>;
};

export type PayloadPreferencesFields_UpdatedAt_Create = {
  __typename?: 'PayloadPreferencesFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_UpdatedAt_Delete = {
  __typename?: 'PayloadPreferencesFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_UpdatedAt_Read = {
  __typename?: 'PayloadPreferencesFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_UpdatedAt_Update = {
  __typename?: 'PayloadPreferencesFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_User = {
  __typename?: 'PayloadPreferencesFields_user';
  create?: Maybe<PayloadPreferencesFields_User_Create>;
  delete?: Maybe<PayloadPreferencesFields_User_Delete>;
  read?: Maybe<PayloadPreferencesFields_User_Read>;
  update?: Maybe<PayloadPreferencesFields_User_Update>;
};

export type PayloadPreferencesFields_User_Create = {
  __typename?: 'PayloadPreferencesFields_user_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_User_Delete = {
  __typename?: 'PayloadPreferencesFields_user_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_User_Read = {
  __typename?: 'PayloadPreferencesFields_user_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_User_Update = {
  __typename?: 'PayloadPreferencesFields_user_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Value = {
  __typename?: 'PayloadPreferencesFields_value';
  create?: Maybe<PayloadPreferencesFields_Value_Create>;
  delete?: Maybe<PayloadPreferencesFields_Value_Delete>;
  read?: Maybe<PayloadPreferencesFields_Value_Read>;
  update?: Maybe<PayloadPreferencesFields_Value_Update>;
};

export type PayloadPreferencesFields_Value_Create = {
  __typename?: 'PayloadPreferencesFields_value_Create';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Value_Delete = {
  __typename?: 'PayloadPreferencesFields_value_Delete';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Value_Read = {
  __typename?: 'PayloadPreferencesFields_value_Read';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesFields_Value_Update = {
  __typename?: 'PayloadPreferencesFields_value_Update';
  permission: Scalars['Boolean']['output'];
};

export type PayloadPreferencesReadAccess = {
  __typename?: 'PayloadPreferencesReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesReadDocAccess = {
  __typename?: 'PayloadPreferencesReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesUpdateAccess = {
  __typename?: 'PayloadPreferencesUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type PayloadPreferencesUpdateDocAccess = {
  __typename?: 'PayloadPreferencesUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type Query = {
  __typename?: 'Query';
  Access?: Maybe<Access>;
  Card?: Maybe<Card>;
  CardSet?: Maybe<CardSet>;
  Cards?: Maybe<Cards>;
  Cities?: Maybe<Cities>;
  City?: Maybe<City>;
  FallbackPublication?: Maybe<FallbackPublication>;
  Location?: Maybe<Location>;
  Locations?: Maybe<Locations>;
  PayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  PayloadLockedDocuments?: Maybe<PayloadLockedDocuments>;
  PayloadPreference?: Maybe<PayloadPreference>;
  PayloadPreferences?: Maybe<PayloadPreferences>;
  Quote?: Maybe<Quote>;
  Quotes?: Maybe<Quotes>;
  SupportGroup?: Maybe<SupportGroup>;
  SupportGroupEvent?: Maybe<SupportGroupEvent>;
  SupportGroupEvents?: Maybe<SupportGroupEvents>;
  SupportGroups?: Maybe<SupportGroups>;
  Topic?: Maybe<Topic>;
  Topics?: Maybe<Topics>;
  User?: Maybe<User>;
  Users?: Maybe<Users>;
  countCards?: Maybe<CountCards>;
  countCities?: Maybe<CountCities>;
  countLocations?: Maybe<CountLocations>;
  countPayloadLockedDocuments?: Maybe<CountPayloadLockedDocuments>;
  countPayloadPreferences?: Maybe<CountPayloadPreferences>;
  countQuotes?: Maybe<CountQuotes>;
  countSupportGroupEvents?: Maybe<CountSupportGroupEvents>;
  countSupportGroups?: Maybe<CountSupportGroups>;
  countTopics?: Maybe<CountTopics>;
  countUsers?: Maybe<CountUsers>;
  docAccessCard?: Maybe<CardsDocAccess>;
  docAccessCardSet?: Maybe<CardSetDocAccess>;
  docAccessCity?: Maybe<CitiesDocAccess>;
  docAccessFallbackPublication?: Maybe<FallbackPublicationsDocAccess>;
  docAccessLocation?: Maybe<LocationsDocAccess>;
  docAccessPayloadLockedDocument?: Maybe<Payload_Locked_DocumentsDocAccess>;
  docAccessPayloadPreference?: Maybe<Payload_PreferencesDocAccess>;
  docAccessQuote?: Maybe<QuotesDocAccess>;
  docAccessSupportGroup?: Maybe<SupportGroupsDocAccess>;
  docAccessSupportGroupEvent?: Maybe<SupportGroupEventsDocAccess>;
  docAccessTopic?: Maybe<TopicsDocAccess>;
  docAccessUser?: Maybe<UsersDocAccess>;
  initializedUser?: Maybe<Scalars['Boolean']['output']>;
  meUser?: Maybe<UsersMe>;
};


export type QueryCardArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryCardSetArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryCardsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Card_Where>;
};


export type QueryCitiesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<City_Where>;
};


export type QueryCityArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryFallbackPublicationArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryLocationArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryLocationsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Location_Where>;
};


export type QueryPayloadLockedDocumentArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryPayloadLockedDocumentsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<PayloadLockedDocument_Where>;
};


export type QueryPayloadPreferenceArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryPayloadPreferencesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<PayloadPreference_Where>;
};


export type QueryQuoteArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryQuotesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Quote_Where>;
};


export type QuerySupportGroupArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QuerySupportGroupEventArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QuerySupportGroupEventsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<SupportGroupEvent_Where>;
};


export type QuerySupportGroupsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<SupportGroup_Where>;
};


export type QueryTopicArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryTopicsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Topic_Where>;
};


export type QueryUserArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['Int']['input'];
  trash?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryUsersArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pagination?: InputMaybe<Scalars['Boolean']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<User_Where>;
};


export type QueryCountCardsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Card_Where>;
};


export type QueryCountCitiesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<City_Where>;
};


export type QueryCountLocationsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Location_Where>;
};


export type QueryCountPayloadLockedDocumentsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<PayloadLockedDocument_Where>;
};


export type QueryCountPayloadPreferencesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<PayloadPreference_Where>;
};


export type QueryCountQuotesArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Quote_Where>;
};


export type QueryCountSupportGroupEventsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<SupportGroupEvent_Where>;
};


export type QueryCountSupportGroupsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<SupportGroup_Where>;
};


export type QueryCountTopicsArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<Topic_Where>;
};


export type QueryCountUsersArgs = {
  draft?: InputMaybe<Scalars['Boolean']['input']>;
  trash?: InputMaybe<Scalars['Boolean']['input']>;
  where?: InputMaybe<User_Where>;
};


export type QueryDocAccessCardArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessCityArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessLocationArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessPayloadLockedDocumentArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessPayloadPreferenceArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessQuoteArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessSupportGroupArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessSupportGroupEventArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessTopicArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessUserArgs = {
  id: Scalars['Int']['input'];
};

export type Quote = {
  __typename?: 'Quote';
  annualDate?: Maybe<DateStruct>;
  body: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  daysReached?: Maybe<Scalars['Float']['output']>;
  id: Scalars['Int']['output'];
  source: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Quote_AnnualDate__Day_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Quote_AnnualDate__Month_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Quote_Body_Operator = {
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
};

export type Quote_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Quote_DaysReached_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Quote_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type Quote_Source_Operator = {
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
};

export type Quote_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Quote_Where = {
  AND?: InputMaybe<Array<InputMaybe<Quote_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Quote_Where_Or>>>;
  annualDate__day?: InputMaybe<Quote_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Quote_AnnualDate__Month_Operator>;
  body?: InputMaybe<Quote_Body_Operator>;
  createdAt?: InputMaybe<Quote_CreatedAt_Operator>;
  daysReached?: InputMaybe<Quote_DaysReached_Operator>;
  id?: InputMaybe<Quote_Id_Operator>;
  source?: InputMaybe<Quote_Source_Operator>;
  updatedAt?: InputMaybe<Quote_UpdatedAt_Operator>;
};

export type Quote_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<Quote_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Quote_Where_Or>>>;
  annualDate__day?: InputMaybe<Quote_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Quote_AnnualDate__Month_Operator>;
  body?: InputMaybe<Quote_Body_Operator>;
  createdAt?: InputMaybe<Quote_CreatedAt_Operator>;
  daysReached?: InputMaybe<Quote_DaysReached_Operator>;
  id?: InputMaybe<Quote_Id_Operator>;
  source?: InputMaybe<Quote_Source_Operator>;
  updatedAt?: InputMaybe<Quote_UpdatedAt_Operator>;
};

export type Quote_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<Quote_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Quote_Where_Or>>>;
  annualDate__day?: InputMaybe<Quote_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Quote_AnnualDate__Month_Operator>;
  body?: InputMaybe<Quote_Body_Operator>;
  createdAt?: InputMaybe<Quote_CreatedAt_Operator>;
  daysReached?: InputMaybe<Quote_DaysReached_Operator>;
  id?: InputMaybe<Quote_Id_Operator>;
  source?: InputMaybe<Quote_Source_Operator>;
  updatedAt?: InputMaybe<Quote_UpdatedAt_Operator>;
};

export type Quotes = {
  __typename?: 'Quotes';
  docs: Array<Quote>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type QuotesCreateAccess = {
  __typename?: 'QuotesCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesCreateDocAccess = {
  __typename?: 'QuotesCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesDeleteAccess = {
  __typename?: 'QuotesDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesDeleteDocAccess = {
  __typename?: 'QuotesDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesDocAccessFields = {
  __typename?: 'QuotesDocAccessFields';
  annualDate?: Maybe<QuotesDocAccessFields_AnnualDate>;
  body?: Maybe<QuotesDocAccessFields_Body>;
  createdAt?: Maybe<QuotesDocAccessFields_CreatedAt>;
  daysReached?: Maybe<QuotesDocAccessFields_DaysReached>;
  source?: Maybe<QuotesDocAccessFields_Source>;
  updatedAt?: Maybe<QuotesDocAccessFields_UpdatedAt>;
};

export type QuotesDocAccessFields_AnnualDate = {
  __typename?: 'QuotesDocAccessFields_annualDate';
  create?: Maybe<QuotesDocAccessFields_AnnualDate_Create>;
  delete?: Maybe<QuotesDocAccessFields_AnnualDate_Delete>;
  fields?: Maybe<QuotesDocAccessFields_AnnualDate_Fields>;
  read?: Maybe<QuotesDocAccessFields_AnnualDate_Read>;
  update?: Maybe<QuotesDocAccessFields_AnnualDate_Update>;
};

export type QuotesDocAccessFields_AnnualDate_Create = {
  __typename?: 'QuotesDocAccessFields_annualDate_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Delete = {
  __typename?: 'QuotesDocAccessFields_annualDate_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Fields = {
  __typename?: 'QuotesDocAccessFields_annualDate_Fields';
  day?: Maybe<QuotesDocAccessFields_AnnualDate_Day>;
  month?: Maybe<QuotesDocAccessFields_AnnualDate_Month>;
};

export type QuotesDocAccessFields_AnnualDate_Read = {
  __typename?: 'QuotesDocAccessFields_annualDate_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Update = {
  __typename?: 'QuotesDocAccessFields_annualDate_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Day = {
  __typename?: 'QuotesDocAccessFields_annualDate_day';
  create?: Maybe<QuotesDocAccessFields_AnnualDate_Day_Create>;
  delete?: Maybe<QuotesDocAccessFields_AnnualDate_Day_Delete>;
  read?: Maybe<QuotesDocAccessFields_AnnualDate_Day_Read>;
  update?: Maybe<QuotesDocAccessFields_AnnualDate_Day_Update>;
};

export type QuotesDocAccessFields_AnnualDate_Day_Create = {
  __typename?: 'QuotesDocAccessFields_annualDate_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Day_Delete = {
  __typename?: 'QuotesDocAccessFields_annualDate_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Day_Read = {
  __typename?: 'QuotesDocAccessFields_annualDate_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Day_Update = {
  __typename?: 'QuotesDocAccessFields_annualDate_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Month = {
  __typename?: 'QuotesDocAccessFields_annualDate_month';
  create?: Maybe<QuotesDocAccessFields_AnnualDate_Month_Create>;
  delete?: Maybe<QuotesDocAccessFields_AnnualDate_Month_Delete>;
  read?: Maybe<QuotesDocAccessFields_AnnualDate_Month_Read>;
  update?: Maybe<QuotesDocAccessFields_AnnualDate_Month_Update>;
};

export type QuotesDocAccessFields_AnnualDate_Month_Create = {
  __typename?: 'QuotesDocAccessFields_annualDate_month_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Month_Delete = {
  __typename?: 'QuotesDocAccessFields_annualDate_month_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Month_Read = {
  __typename?: 'QuotesDocAccessFields_annualDate_month_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_AnnualDate_Month_Update = {
  __typename?: 'QuotesDocAccessFields_annualDate_month_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Body = {
  __typename?: 'QuotesDocAccessFields_body';
  create?: Maybe<QuotesDocAccessFields_Body_Create>;
  delete?: Maybe<QuotesDocAccessFields_Body_Delete>;
  read?: Maybe<QuotesDocAccessFields_Body_Read>;
  update?: Maybe<QuotesDocAccessFields_Body_Update>;
};

export type QuotesDocAccessFields_Body_Create = {
  __typename?: 'QuotesDocAccessFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Body_Delete = {
  __typename?: 'QuotesDocAccessFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Body_Read = {
  __typename?: 'QuotesDocAccessFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Body_Update = {
  __typename?: 'QuotesDocAccessFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_CreatedAt = {
  __typename?: 'QuotesDocAccessFields_createdAt';
  create?: Maybe<QuotesDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<QuotesDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<QuotesDocAccessFields_CreatedAt_Read>;
  update?: Maybe<QuotesDocAccessFields_CreatedAt_Update>;
};

export type QuotesDocAccessFields_CreatedAt_Create = {
  __typename?: 'QuotesDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_CreatedAt_Delete = {
  __typename?: 'QuotesDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_CreatedAt_Read = {
  __typename?: 'QuotesDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_CreatedAt_Update = {
  __typename?: 'QuotesDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_DaysReached = {
  __typename?: 'QuotesDocAccessFields_daysReached';
  create?: Maybe<QuotesDocAccessFields_DaysReached_Create>;
  delete?: Maybe<QuotesDocAccessFields_DaysReached_Delete>;
  read?: Maybe<QuotesDocAccessFields_DaysReached_Read>;
  update?: Maybe<QuotesDocAccessFields_DaysReached_Update>;
};

export type QuotesDocAccessFields_DaysReached_Create = {
  __typename?: 'QuotesDocAccessFields_daysReached_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_DaysReached_Delete = {
  __typename?: 'QuotesDocAccessFields_daysReached_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_DaysReached_Read = {
  __typename?: 'QuotesDocAccessFields_daysReached_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_DaysReached_Update = {
  __typename?: 'QuotesDocAccessFields_daysReached_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Source = {
  __typename?: 'QuotesDocAccessFields_source';
  create?: Maybe<QuotesDocAccessFields_Source_Create>;
  delete?: Maybe<QuotesDocAccessFields_Source_Delete>;
  read?: Maybe<QuotesDocAccessFields_Source_Read>;
  update?: Maybe<QuotesDocAccessFields_Source_Update>;
};

export type QuotesDocAccessFields_Source_Create = {
  __typename?: 'QuotesDocAccessFields_source_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Source_Delete = {
  __typename?: 'QuotesDocAccessFields_source_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Source_Read = {
  __typename?: 'QuotesDocAccessFields_source_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_Source_Update = {
  __typename?: 'QuotesDocAccessFields_source_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_UpdatedAt = {
  __typename?: 'QuotesDocAccessFields_updatedAt';
  create?: Maybe<QuotesDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<QuotesDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<QuotesDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<QuotesDocAccessFields_UpdatedAt_Update>;
};

export type QuotesDocAccessFields_UpdatedAt_Create = {
  __typename?: 'QuotesDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'QuotesDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_UpdatedAt_Read = {
  __typename?: 'QuotesDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesDocAccessFields_UpdatedAt_Update = {
  __typename?: 'QuotesDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields = {
  __typename?: 'QuotesFields';
  annualDate?: Maybe<QuotesFields_AnnualDate>;
  body?: Maybe<QuotesFields_Body>;
  createdAt?: Maybe<QuotesFields_CreatedAt>;
  daysReached?: Maybe<QuotesFields_DaysReached>;
  source?: Maybe<QuotesFields_Source>;
  updatedAt?: Maybe<QuotesFields_UpdatedAt>;
};

export type QuotesFields_AnnualDate = {
  __typename?: 'QuotesFields_annualDate';
  create?: Maybe<QuotesFields_AnnualDate_Create>;
  delete?: Maybe<QuotesFields_AnnualDate_Delete>;
  fields?: Maybe<QuotesFields_AnnualDate_Fields>;
  read?: Maybe<QuotesFields_AnnualDate_Read>;
  update?: Maybe<QuotesFields_AnnualDate_Update>;
};

export type QuotesFields_AnnualDate_Create = {
  __typename?: 'QuotesFields_annualDate_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Delete = {
  __typename?: 'QuotesFields_annualDate_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Fields = {
  __typename?: 'QuotesFields_annualDate_Fields';
  day?: Maybe<QuotesFields_AnnualDate_Day>;
  month?: Maybe<QuotesFields_AnnualDate_Month>;
};

export type QuotesFields_AnnualDate_Read = {
  __typename?: 'QuotesFields_annualDate_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Update = {
  __typename?: 'QuotesFields_annualDate_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Day = {
  __typename?: 'QuotesFields_annualDate_day';
  create?: Maybe<QuotesFields_AnnualDate_Day_Create>;
  delete?: Maybe<QuotesFields_AnnualDate_Day_Delete>;
  read?: Maybe<QuotesFields_AnnualDate_Day_Read>;
  update?: Maybe<QuotesFields_AnnualDate_Day_Update>;
};

export type QuotesFields_AnnualDate_Day_Create = {
  __typename?: 'QuotesFields_annualDate_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Day_Delete = {
  __typename?: 'QuotesFields_annualDate_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Day_Read = {
  __typename?: 'QuotesFields_annualDate_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Day_Update = {
  __typename?: 'QuotesFields_annualDate_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Month = {
  __typename?: 'QuotesFields_annualDate_month';
  create?: Maybe<QuotesFields_AnnualDate_Month_Create>;
  delete?: Maybe<QuotesFields_AnnualDate_Month_Delete>;
  read?: Maybe<QuotesFields_AnnualDate_Month_Read>;
  update?: Maybe<QuotesFields_AnnualDate_Month_Update>;
};

export type QuotesFields_AnnualDate_Month_Create = {
  __typename?: 'QuotesFields_annualDate_month_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Month_Delete = {
  __typename?: 'QuotesFields_annualDate_month_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Month_Read = {
  __typename?: 'QuotesFields_annualDate_month_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_AnnualDate_Month_Update = {
  __typename?: 'QuotesFields_annualDate_month_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Body = {
  __typename?: 'QuotesFields_body';
  create?: Maybe<QuotesFields_Body_Create>;
  delete?: Maybe<QuotesFields_Body_Delete>;
  read?: Maybe<QuotesFields_Body_Read>;
  update?: Maybe<QuotesFields_Body_Update>;
};

export type QuotesFields_Body_Create = {
  __typename?: 'QuotesFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Body_Delete = {
  __typename?: 'QuotesFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Body_Read = {
  __typename?: 'QuotesFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Body_Update = {
  __typename?: 'QuotesFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_CreatedAt = {
  __typename?: 'QuotesFields_createdAt';
  create?: Maybe<QuotesFields_CreatedAt_Create>;
  delete?: Maybe<QuotesFields_CreatedAt_Delete>;
  read?: Maybe<QuotesFields_CreatedAt_Read>;
  update?: Maybe<QuotesFields_CreatedAt_Update>;
};

export type QuotesFields_CreatedAt_Create = {
  __typename?: 'QuotesFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_CreatedAt_Delete = {
  __typename?: 'QuotesFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_CreatedAt_Read = {
  __typename?: 'QuotesFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_CreatedAt_Update = {
  __typename?: 'QuotesFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_DaysReached = {
  __typename?: 'QuotesFields_daysReached';
  create?: Maybe<QuotesFields_DaysReached_Create>;
  delete?: Maybe<QuotesFields_DaysReached_Delete>;
  read?: Maybe<QuotesFields_DaysReached_Read>;
  update?: Maybe<QuotesFields_DaysReached_Update>;
};

export type QuotesFields_DaysReached_Create = {
  __typename?: 'QuotesFields_daysReached_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_DaysReached_Delete = {
  __typename?: 'QuotesFields_daysReached_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_DaysReached_Read = {
  __typename?: 'QuotesFields_daysReached_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_DaysReached_Update = {
  __typename?: 'QuotesFields_daysReached_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Source = {
  __typename?: 'QuotesFields_source';
  create?: Maybe<QuotesFields_Source_Create>;
  delete?: Maybe<QuotesFields_Source_Delete>;
  read?: Maybe<QuotesFields_Source_Read>;
  update?: Maybe<QuotesFields_Source_Update>;
};

export type QuotesFields_Source_Create = {
  __typename?: 'QuotesFields_source_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Source_Delete = {
  __typename?: 'QuotesFields_source_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Source_Read = {
  __typename?: 'QuotesFields_source_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_Source_Update = {
  __typename?: 'QuotesFields_source_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_UpdatedAt = {
  __typename?: 'QuotesFields_updatedAt';
  create?: Maybe<QuotesFields_UpdatedAt_Create>;
  delete?: Maybe<QuotesFields_UpdatedAt_Delete>;
  read?: Maybe<QuotesFields_UpdatedAt_Read>;
  update?: Maybe<QuotesFields_UpdatedAt_Update>;
};

export type QuotesFields_UpdatedAt_Create = {
  __typename?: 'QuotesFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_UpdatedAt_Delete = {
  __typename?: 'QuotesFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_UpdatedAt_Read = {
  __typename?: 'QuotesFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type QuotesFields_UpdatedAt_Update = {
  __typename?: 'QuotesFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type QuotesReadAccess = {
  __typename?: 'QuotesReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesReadDocAccess = {
  __typename?: 'QuotesReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesUpdateAccess = {
  __typename?: 'QuotesUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type QuotesUpdateDocAccess = {
  __typename?: 'QuotesUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroup = {
  __typename?: 'SupportGroup';
  _supportGroups_supportGroups_order?: Maybe<Scalars['String']['output']>;
  city?: Maybe<City>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  events?: Maybe<SupportGroup_Events>;
  id: Scalars['Int']['output'];
  location: Location;
  name: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};


export type SupportGroupEventsArgs = {
  count?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<SupportGroupEvent_Where>;
};

export type SupportGroupEvent = {
  __typename?: 'SupportGroupEvent';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  day: Scalars['Float']['output'];
  duration: Scalars['Float']['output'];
  id: Scalars['Int']['output'];
  sequence: Scalars['Float']['output'];
  start?: Maybe<TimeStruct>;
  supportGroup: SupportGroup;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type SupportGroupEvent_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportGroupEvent_Day_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type SupportGroupEvent_Duration_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type SupportGroupEvent_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type SupportGroupEvent_Sequence_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type SupportGroupEvent_Start__Hour_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type SupportGroupEvent_Start__Minute_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type SupportGroupEvent_SupportGroup_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  equals?: InputMaybe<Scalars['JSON']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  not_equals?: InputMaybe<Scalars['JSON']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
};

export type SupportGroupEvent_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportGroupEvent_Where = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_Or>>>;
  createdAt?: InputMaybe<SupportGroupEvent_CreatedAt_Operator>;
  day?: InputMaybe<SupportGroupEvent_Day_Operator>;
  duration?: InputMaybe<SupportGroupEvent_Duration_Operator>;
  id?: InputMaybe<SupportGroupEvent_Id_Operator>;
  sequence?: InputMaybe<SupportGroupEvent_Sequence_Operator>;
  start__hour?: InputMaybe<SupportGroupEvent_Start__Hour_Operator>;
  start__minute?: InputMaybe<SupportGroupEvent_Start__Minute_Operator>;
  supportGroup?: InputMaybe<SupportGroupEvent_SupportGroup_Operator>;
  updatedAt?: InputMaybe<SupportGroupEvent_UpdatedAt_Operator>;
};

export type SupportGroupEvent_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_Or>>>;
  createdAt?: InputMaybe<SupportGroupEvent_CreatedAt_Operator>;
  day?: InputMaybe<SupportGroupEvent_Day_Operator>;
  duration?: InputMaybe<SupportGroupEvent_Duration_Operator>;
  id?: InputMaybe<SupportGroupEvent_Id_Operator>;
  sequence?: InputMaybe<SupportGroupEvent_Sequence_Operator>;
  start__hour?: InputMaybe<SupportGroupEvent_Start__Hour_Operator>;
  start__minute?: InputMaybe<SupportGroupEvent_Start__Minute_Operator>;
  supportGroup?: InputMaybe<SupportGroupEvent_SupportGroup_Operator>;
  updatedAt?: InputMaybe<SupportGroupEvent_UpdatedAt_Operator>;
};

export type SupportGroupEvent_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroupEvent_Where_Or>>>;
  createdAt?: InputMaybe<SupportGroupEvent_CreatedAt_Operator>;
  day?: InputMaybe<SupportGroupEvent_Day_Operator>;
  duration?: InputMaybe<SupportGroupEvent_Duration_Operator>;
  id?: InputMaybe<SupportGroupEvent_Id_Operator>;
  sequence?: InputMaybe<SupportGroupEvent_Sequence_Operator>;
  start__hour?: InputMaybe<SupportGroupEvent_Start__Hour_Operator>;
  start__minute?: InputMaybe<SupportGroupEvent_Start__Minute_Operator>;
  supportGroup?: InputMaybe<SupportGroupEvent_SupportGroup_Operator>;
  updatedAt?: InputMaybe<SupportGroupEvent_UpdatedAt_Operator>;
};

export type SupportGroupEvents = {
  __typename?: 'SupportGroupEvents';
  docs: Array<SupportGroupEvent>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type SupportGroupEventsCreateAccess = {
  __typename?: 'SupportGroupEventsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsCreateDocAccess = {
  __typename?: 'SupportGroupEventsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsDeleteAccess = {
  __typename?: 'SupportGroupEventsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsDeleteDocAccess = {
  __typename?: 'SupportGroupEventsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsDocAccessFields = {
  __typename?: 'SupportGroupEventsDocAccessFields';
  createdAt?: Maybe<SupportGroupEventsDocAccessFields_CreatedAt>;
  day?: Maybe<SupportGroupEventsDocAccessFields_Day>;
  duration?: Maybe<SupportGroupEventsDocAccessFields_Duration>;
  sequence?: Maybe<SupportGroupEventsDocAccessFields_Sequence>;
  start?: Maybe<SupportGroupEventsDocAccessFields_Start>;
  supportGroup?: Maybe<SupportGroupEventsDocAccessFields_SupportGroup>;
  updatedAt?: Maybe<SupportGroupEventsDocAccessFields_UpdatedAt>;
};

export type SupportGroupEventsDocAccessFields_CreatedAt = {
  __typename?: 'SupportGroupEventsDocAccessFields_createdAt';
  create?: Maybe<SupportGroupEventsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_CreatedAt_Update>;
};

export type SupportGroupEventsDocAccessFields_CreatedAt_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_CreatedAt_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_CreatedAt_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Day = {
  __typename?: 'SupportGroupEventsDocAccessFields_day';
  create?: Maybe<SupportGroupEventsDocAccessFields_Day_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Day_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Day_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Day_Update>;
};

export type SupportGroupEventsDocAccessFields_Day_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Day_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Day_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Day_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Duration = {
  __typename?: 'SupportGroupEventsDocAccessFields_duration';
  create?: Maybe<SupportGroupEventsDocAccessFields_Duration_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Duration_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Duration_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Duration_Update>;
};

export type SupportGroupEventsDocAccessFields_Duration_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_duration_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Duration_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_duration_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Duration_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_duration_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Duration_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_duration_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Sequence = {
  __typename?: 'SupportGroupEventsDocAccessFields_sequence';
  create?: Maybe<SupportGroupEventsDocAccessFields_Sequence_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Sequence_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Sequence_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Sequence_Update>;
};

export type SupportGroupEventsDocAccessFields_Sequence_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_sequence_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Sequence_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_sequence_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Sequence_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_sequence_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Sequence_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_sequence_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start = {
  __typename?: 'SupportGroupEventsDocAccessFields_start';
  create?: Maybe<SupportGroupEventsDocAccessFields_Start_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Start_Delete>;
  fields?: Maybe<SupportGroupEventsDocAccessFields_Start_Fields>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Start_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Start_Update>;
};

export type SupportGroupEventsDocAccessFields_Start_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Fields = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_Fields';
  hour?: Maybe<SupportGroupEventsDocAccessFields_Start_Hour>;
  minute?: Maybe<SupportGroupEventsDocAccessFields_Start_Minute>;
};

export type SupportGroupEventsDocAccessFields_Start_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Hour = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_hour';
  create?: Maybe<SupportGroupEventsDocAccessFields_Start_Hour_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Start_Hour_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Start_Hour_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Start_Hour_Update>;
};

export type SupportGroupEventsDocAccessFields_Start_Hour_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_hour_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Hour_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_hour_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Hour_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_hour_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Hour_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_hour_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Minute = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_minute';
  create?: Maybe<SupportGroupEventsDocAccessFields_Start_Minute_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_Start_Minute_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_Start_Minute_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_Start_Minute_Update>;
};

export type SupportGroupEventsDocAccessFields_Start_Minute_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_minute_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Minute_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_minute_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Minute_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_minute_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_Start_Minute_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_start_minute_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_SupportGroup = {
  __typename?: 'SupportGroupEventsDocAccessFields_supportGroup';
  create?: Maybe<SupportGroupEventsDocAccessFields_SupportGroup_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_SupportGroup_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_SupportGroup_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_SupportGroup_Update>;
};

export type SupportGroupEventsDocAccessFields_SupportGroup_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_supportGroup_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_SupportGroup_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_supportGroup_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_SupportGroup_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_supportGroup_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_SupportGroup_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_supportGroup_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_UpdatedAt = {
  __typename?: 'SupportGroupEventsDocAccessFields_updatedAt';
  create?: Maybe<SupportGroupEventsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<SupportGroupEventsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<SupportGroupEventsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<SupportGroupEventsDocAccessFields_UpdatedAt_Update>;
};

export type SupportGroupEventsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'SupportGroupEventsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'SupportGroupEventsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'SupportGroupEventsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'SupportGroupEventsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields = {
  __typename?: 'SupportGroupEventsFields';
  createdAt?: Maybe<SupportGroupEventsFields_CreatedAt>;
  day?: Maybe<SupportGroupEventsFields_Day>;
  duration?: Maybe<SupportGroupEventsFields_Duration>;
  sequence?: Maybe<SupportGroupEventsFields_Sequence>;
  start?: Maybe<SupportGroupEventsFields_Start>;
  supportGroup?: Maybe<SupportGroupEventsFields_SupportGroup>;
  updatedAt?: Maybe<SupportGroupEventsFields_UpdatedAt>;
};

export type SupportGroupEventsFields_CreatedAt = {
  __typename?: 'SupportGroupEventsFields_createdAt';
  create?: Maybe<SupportGroupEventsFields_CreatedAt_Create>;
  delete?: Maybe<SupportGroupEventsFields_CreatedAt_Delete>;
  read?: Maybe<SupportGroupEventsFields_CreatedAt_Read>;
  update?: Maybe<SupportGroupEventsFields_CreatedAt_Update>;
};

export type SupportGroupEventsFields_CreatedAt_Create = {
  __typename?: 'SupportGroupEventsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_CreatedAt_Delete = {
  __typename?: 'SupportGroupEventsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_CreatedAt_Read = {
  __typename?: 'SupportGroupEventsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_CreatedAt_Update = {
  __typename?: 'SupportGroupEventsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Day = {
  __typename?: 'SupportGroupEventsFields_day';
  create?: Maybe<SupportGroupEventsFields_Day_Create>;
  delete?: Maybe<SupportGroupEventsFields_Day_Delete>;
  read?: Maybe<SupportGroupEventsFields_Day_Read>;
  update?: Maybe<SupportGroupEventsFields_Day_Update>;
};

export type SupportGroupEventsFields_Day_Create = {
  __typename?: 'SupportGroupEventsFields_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Day_Delete = {
  __typename?: 'SupportGroupEventsFields_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Day_Read = {
  __typename?: 'SupportGroupEventsFields_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Day_Update = {
  __typename?: 'SupportGroupEventsFields_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Duration = {
  __typename?: 'SupportGroupEventsFields_duration';
  create?: Maybe<SupportGroupEventsFields_Duration_Create>;
  delete?: Maybe<SupportGroupEventsFields_Duration_Delete>;
  read?: Maybe<SupportGroupEventsFields_Duration_Read>;
  update?: Maybe<SupportGroupEventsFields_Duration_Update>;
};

export type SupportGroupEventsFields_Duration_Create = {
  __typename?: 'SupportGroupEventsFields_duration_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Duration_Delete = {
  __typename?: 'SupportGroupEventsFields_duration_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Duration_Read = {
  __typename?: 'SupportGroupEventsFields_duration_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Duration_Update = {
  __typename?: 'SupportGroupEventsFields_duration_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Sequence = {
  __typename?: 'SupportGroupEventsFields_sequence';
  create?: Maybe<SupportGroupEventsFields_Sequence_Create>;
  delete?: Maybe<SupportGroupEventsFields_Sequence_Delete>;
  read?: Maybe<SupportGroupEventsFields_Sequence_Read>;
  update?: Maybe<SupportGroupEventsFields_Sequence_Update>;
};

export type SupportGroupEventsFields_Sequence_Create = {
  __typename?: 'SupportGroupEventsFields_sequence_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Sequence_Delete = {
  __typename?: 'SupportGroupEventsFields_sequence_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Sequence_Read = {
  __typename?: 'SupportGroupEventsFields_sequence_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Sequence_Update = {
  __typename?: 'SupportGroupEventsFields_sequence_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start = {
  __typename?: 'SupportGroupEventsFields_start';
  create?: Maybe<SupportGroupEventsFields_Start_Create>;
  delete?: Maybe<SupportGroupEventsFields_Start_Delete>;
  fields?: Maybe<SupportGroupEventsFields_Start_Fields>;
  read?: Maybe<SupportGroupEventsFields_Start_Read>;
  update?: Maybe<SupportGroupEventsFields_Start_Update>;
};

export type SupportGroupEventsFields_Start_Create = {
  __typename?: 'SupportGroupEventsFields_start_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Delete = {
  __typename?: 'SupportGroupEventsFields_start_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Fields = {
  __typename?: 'SupportGroupEventsFields_start_Fields';
  hour?: Maybe<SupportGroupEventsFields_Start_Hour>;
  minute?: Maybe<SupportGroupEventsFields_Start_Minute>;
};

export type SupportGroupEventsFields_Start_Read = {
  __typename?: 'SupportGroupEventsFields_start_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Update = {
  __typename?: 'SupportGroupEventsFields_start_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Hour = {
  __typename?: 'SupportGroupEventsFields_start_hour';
  create?: Maybe<SupportGroupEventsFields_Start_Hour_Create>;
  delete?: Maybe<SupportGroupEventsFields_Start_Hour_Delete>;
  read?: Maybe<SupportGroupEventsFields_Start_Hour_Read>;
  update?: Maybe<SupportGroupEventsFields_Start_Hour_Update>;
};

export type SupportGroupEventsFields_Start_Hour_Create = {
  __typename?: 'SupportGroupEventsFields_start_hour_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Hour_Delete = {
  __typename?: 'SupportGroupEventsFields_start_hour_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Hour_Read = {
  __typename?: 'SupportGroupEventsFields_start_hour_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Hour_Update = {
  __typename?: 'SupportGroupEventsFields_start_hour_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Minute = {
  __typename?: 'SupportGroupEventsFields_start_minute';
  create?: Maybe<SupportGroupEventsFields_Start_Minute_Create>;
  delete?: Maybe<SupportGroupEventsFields_Start_Minute_Delete>;
  read?: Maybe<SupportGroupEventsFields_Start_Minute_Read>;
  update?: Maybe<SupportGroupEventsFields_Start_Minute_Update>;
};

export type SupportGroupEventsFields_Start_Minute_Create = {
  __typename?: 'SupportGroupEventsFields_start_minute_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Minute_Delete = {
  __typename?: 'SupportGroupEventsFields_start_minute_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Minute_Read = {
  __typename?: 'SupportGroupEventsFields_start_minute_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_Start_Minute_Update = {
  __typename?: 'SupportGroupEventsFields_start_minute_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_SupportGroup = {
  __typename?: 'SupportGroupEventsFields_supportGroup';
  create?: Maybe<SupportGroupEventsFields_SupportGroup_Create>;
  delete?: Maybe<SupportGroupEventsFields_SupportGroup_Delete>;
  read?: Maybe<SupportGroupEventsFields_SupportGroup_Read>;
  update?: Maybe<SupportGroupEventsFields_SupportGroup_Update>;
};

export type SupportGroupEventsFields_SupportGroup_Create = {
  __typename?: 'SupportGroupEventsFields_supportGroup_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_SupportGroup_Delete = {
  __typename?: 'SupportGroupEventsFields_supportGroup_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_SupportGroup_Read = {
  __typename?: 'SupportGroupEventsFields_supportGroup_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_SupportGroup_Update = {
  __typename?: 'SupportGroupEventsFields_supportGroup_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_UpdatedAt = {
  __typename?: 'SupportGroupEventsFields_updatedAt';
  create?: Maybe<SupportGroupEventsFields_UpdatedAt_Create>;
  delete?: Maybe<SupportGroupEventsFields_UpdatedAt_Delete>;
  read?: Maybe<SupportGroupEventsFields_UpdatedAt_Read>;
  update?: Maybe<SupportGroupEventsFields_UpdatedAt_Update>;
};

export type SupportGroupEventsFields_UpdatedAt_Create = {
  __typename?: 'SupportGroupEventsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_UpdatedAt_Delete = {
  __typename?: 'SupportGroupEventsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_UpdatedAt_Read = {
  __typename?: 'SupportGroupEventsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsFields_UpdatedAt_Update = {
  __typename?: 'SupportGroupEventsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupEventsReadAccess = {
  __typename?: 'SupportGroupEventsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsReadDocAccess = {
  __typename?: 'SupportGroupEventsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsUpdateAccess = {
  __typename?: 'SupportGroupEventsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupEventsUpdateDocAccess = {
  __typename?: 'SupportGroupEventsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroup_Events = {
  __typename?: 'SupportGroup_Events';
  docs: Array<SupportGroupEvent>;
  hasNextPage: Scalars['Boolean']['output'];
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type SupportGroup__SupportGroups_SupportGroups_Order_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type SupportGroup_City_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  equals?: InputMaybe<Scalars['JSON']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  not_equals?: InputMaybe<Scalars['JSON']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
};

export type SupportGroup_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportGroup_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type SupportGroup_Location_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  equals?: InputMaybe<Scalars['JSON']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
  not_equals?: InputMaybe<Scalars['JSON']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['JSON']['input']>>>;
};

export type SupportGroup_Name_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type SupportGroup_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportGroup_Where = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroup_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroup_Where_Or>>>;
  _supportGroups_supportGroups_order?: InputMaybe<SupportGroup__SupportGroups_SupportGroups_Order_Operator>;
  city?: InputMaybe<SupportGroup_City_Operator>;
  createdAt?: InputMaybe<SupportGroup_CreatedAt_Operator>;
  id?: InputMaybe<SupportGroup_Id_Operator>;
  location?: InputMaybe<SupportGroup_Location_Operator>;
  name?: InputMaybe<SupportGroup_Name_Operator>;
  updatedAt?: InputMaybe<SupportGroup_UpdatedAt_Operator>;
};

export type SupportGroup_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroup_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroup_Where_Or>>>;
  _supportGroups_supportGroups_order?: InputMaybe<SupportGroup__SupportGroups_SupportGroups_Order_Operator>;
  city?: InputMaybe<SupportGroup_City_Operator>;
  createdAt?: InputMaybe<SupportGroup_CreatedAt_Operator>;
  id?: InputMaybe<SupportGroup_Id_Operator>;
  location?: InputMaybe<SupportGroup_Location_Operator>;
  name?: InputMaybe<SupportGroup_Name_Operator>;
  updatedAt?: InputMaybe<SupportGroup_UpdatedAt_Operator>;
};

export type SupportGroup_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<SupportGroup_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<SupportGroup_Where_Or>>>;
  _supportGroups_supportGroups_order?: InputMaybe<SupportGroup__SupportGroups_SupportGroups_Order_Operator>;
  city?: InputMaybe<SupportGroup_City_Operator>;
  createdAt?: InputMaybe<SupportGroup_CreatedAt_Operator>;
  id?: InputMaybe<SupportGroup_Id_Operator>;
  location?: InputMaybe<SupportGroup_Location_Operator>;
  name?: InputMaybe<SupportGroup_Name_Operator>;
  updatedAt?: InputMaybe<SupportGroup_UpdatedAt_Operator>;
};

export type SupportGroups = {
  __typename?: 'SupportGroups';
  docs: Array<SupportGroup>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type SupportGroupsCreateAccess = {
  __typename?: 'SupportGroupsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsCreateDocAccess = {
  __typename?: 'SupportGroupsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsDeleteAccess = {
  __typename?: 'SupportGroupsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsDeleteDocAccess = {
  __typename?: 'SupportGroupsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsDocAccessFields = {
  __typename?: 'SupportGroupsDocAccessFields';
  _supportGroups_supportGroups_order?: Maybe<SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order>;
  city?: Maybe<SupportGroupsDocAccessFields_City>;
  createdAt?: Maybe<SupportGroupsDocAccessFields_CreatedAt>;
  events?: Maybe<SupportGroupsDocAccessFields_Events>;
  location?: Maybe<SupportGroupsDocAccessFields_Location>;
  name?: Maybe<SupportGroupsDocAccessFields_Name>;
  updatedAt?: Maybe<SupportGroupsDocAccessFields_UpdatedAt>;
};

export type SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order = {
  __typename?: 'SupportGroupsDocAccessFields__supportGroups_supportGroups_order';
  create?: Maybe<SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Read>;
  update?: Maybe<SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Update>;
};

export type SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Create = {
  __typename?: 'SupportGroupsDocAccessFields__supportGroups_supportGroups_order_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Delete = {
  __typename?: 'SupportGroupsDocAccessFields__supportGroups_supportGroups_order_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Read = {
  __typename?: 'SupportGroupsDocAccessFields__supportGroups_supportGroups_order_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields__SupportGroups_SupportGroups_Order_Update = {
  __typename?: 'SupportGroupsDocAccessFields__supportGroups_supportGroups_order_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_City = {
  __typename?: 'SupportGroupsDocAccessFields_city';
  create?: Maybe<SupportGroupsDocAccessFields_City_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_City_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_City_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_City_Update>;
};

export type SupportGroupsDocAccessFields_City_Create = {
  __typename?: 'SupportGroupsDocAccessFields_city_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_City_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_city_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_City_Read = {
  __typename?: 'SupportGroupsDocAccessFields_city_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_City_Update = {
  __typename?: 'SupportGroupsDocAccessFields_city_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_CreatedAt = {
  __typename?: 'SupportGroupsDocAccessFields_createdAt';
  create?: Maybe<SupportGroupsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_CreatedAt_Update>;
};

export type SupportGroupsDocAccessFields_CreatedAt_Create = {
  __typename?: 'SupportGroupsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_CreatedAt_Read = {
  __typename?: 'SupportGroupsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_CreatedAt_Update = {
  __typename?: 'SupportGroupsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Events = {
  __typename?: 'SupportGroupsDocAccessFields_events';
  create?: Maybe<SupportGroupsDocAccessFields_Events_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_Events_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_Events_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_Events_Update>;
};

export type SupportGroupsDocAccessFields_Events_Create = {
  __typename?: 'SupportGroupsDocAccessFields_events_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Events_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_events_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Events_Read = {
  __typename?: 'SupportGroupsDocAccessFields_events_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Events_Update = {
  __typename?: 'SupportGroupsDocAccessFields_events_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Location = {
  __typename?: 'SupportGroupsDocAccessFields_location';
  create?: Maybe<SupportGroupsDocAccessFields_Location_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_Location_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_Location_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_Location_Update>;
};

export type SupportGroupsDocAccessFields_Location_Create = {
  __typename?: 'SupportGroupsDocAccessFields_location_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Location_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_location_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Location_Read = {
  __typename?: 'SupportGroupsDocAccessFields_location_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Location_Update = {
  __typename?: 'SupportGroupsDocAccessFields_location_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Name = {
  __typename?: 'SupportGroupsDocAccessFields_name';
  create?: Maybe<SupportGroupsDocAccessFields_Name_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_Name_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_Name_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_Name_Update>;
};

export type SupportGroupsDocAccessFields_Name_Create = {
  __typename?: 'SupportGroupsDocAccessFields_name_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Name_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_name_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Name_Read = {
  __typename?: 'SupportGroupsDocAccessFields_name_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_Name_Update = {
  __typename?: 'SupportGroupsDocAccessFields_name_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_UpdatedAt = {
  __typename?: 'SupportGroupsDocAccessFields_updatedAt';
  create?: Maybe<SupportGroupsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<SupportGroupsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<SupportGroupsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<SupportGroupsDocAccessFields_UpdatedAt_Update>;
};

export type SupportGroupsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'SupportGroupsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'SupportGroupsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'SupportGroupsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'SupportGroupsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields = {
  __typename?: 'SupportGroupsFields';
  _supportGroups_supportGroups_order?: Maybe<SupportGroupsFields__SupportGroups_SupportGroups_Order>;
  city?: Maybe<SupportGroupsFields_City>;
  createdAt?: Maybe<SupportGroupsFields_CreatedAt>;
  events?: Maybe<SupportGroupsFields_Events>;
  location?: Maybe<SupportGroupsFields_Location>;
  name?: Maybe<SupportGroupsFields_Name>;
  updatedAt?: Maybe<SupportGroupsFields_UpdatedAt>;
};

export type SupportGroupsFields__SupportGroups_SupportGroups_Order = {
  __typename?: 'SupportGroupsFields__supportGroups_supportGroups_order';
  create?: Maybe<SupportGroupsFields__SupportGroups_SupportGroups_Order_Create>;
  delete?: Maybe<SupportGroupsFields__SupportGroups_SupportGroups_Order_Delete>;
  read?: Maybe<SupportGroupsFields__SupportGroups_SupportGroups_Order_Read>;
  update?: Maybe<SupportGroupsFields__SupportGroups_SupportGroups_Order_Update>;
};

export type SupportGroupsFields__SupportGroups_SupportGroups_Order_Create = {
  __typename?: 'SupportGroupsFields__supportGroups_supportGroups_order_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields__SupportGroups_SupportGroups_Order_Delete = {
  __typename?: 'SupportGroupsFields__supportGroups_supportGroups_order_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields__SupportGroups_SupportGroups_Order_Read = {
  __typename?: 'SupportGroupsFields__supportGroups_supportGroups_order_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields__SupportGroups_SupportGroups_Order_Update = {
  __typename?: 'SupportGroupsFields__supportGroups_supportGroups_order_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_City = {
  __typename?: 'SupportGroupsFields_city';
  create?: Maybe<SupportGroupsFields_City_Create>;
  delete?: Maybe<SupportGroupsFields_City_Delete>;
  read?: Maybe<SupportGroupsFields_City_Read>;
  update?: Maybe<SupportGroupsFields_City_Update>;
};

export type SupportGroupsFields_City_Create = {
  __typename?: 'SupportGroupsFields_city_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_City_Delete = {
  __typename?: 'SupportGroupsFields_city_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_City_Read = {
  __typename?: 'SupportGroupsFields_city_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_City_Update = {
  __typename?: 'SupportGroupsFields_city_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_CreatedAt = {
  __typename?: 'SupportGroupsFields_createdAt';
  create?: Maybe<SupportGroupsFields_CreatedAt_Create>;
  delete?: Maybe<SupportGroupsFields_CreatedAt_Delete>;
  read?: Maybe<SupportGroupsFields_CreatedAt_Read>;
  update?: Maybe<SupportGroupsFields_CreatedAt_Update>;
};

export type SupportGroupsFields_CreatedAt_Create = {
  __typename?: 'SupportGroupsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_CreatedAt_Delete = {
  __typename?: 'SupportGroupsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_CreatedAt_Read = {
  __typename?: 'SupportGroupsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_CreatedAt_Update = {
  __typename?: 'SupportGroupsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Events = {
  __typename?: 'SupportGroupsFields_events';
  create?: Maybe<SupportGroupsFields_Events_Create>;
  delete?: Maybe<SupportGroupsFields_Events_Delete>;
  read?: Maybe<SupportGroupsFields_Events_Read>;
  update?: Maybe<SupportGroupsFields_Events_Update>;
};

export type SupportGroupsFields_Events_Create = {
  __typename?: 'SupportGroupsFields_events_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Events_Delete = {
  __typename?: 'SupportGroupsFields_events_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Events_Read = {
  __typename?: 'SupportGroupsFields_events_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Events_Update = {
  __typename?: 'SupportGroupsFields_events_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Location = {
  __typename?: 'SupportGroupsFields_location';
  create?: Maybe<SupportGroupsFields_Location_Create>;
  delete?: Maybe<SupportGroupsFields_Location_Delete>;
  read?: Maybe<SupportGroupsFields_Location_Read>;
  update?: Maybe<SupportGroupsFields_Location_Update>;
};

export type SupportGroupsFields_Location_Create = {
  __typename?: 'SupportGroupsFields_location_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Location_Delete = {
  __typename?: 'SupportGroupsFields_location_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Location_Read = {
  __typename?: 'SupportGroupsFields_location_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Location_Update = {
  __typename?: 'SupportGroupsFields_location_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Name = {
  __typename?: 'SupportGroupsFields_name';
  create?: Maybe<SupportGroupsFields_Name_Create>;
  delete?: Maybe<SupportGroupsFields_Name_Delete>;
  read?: Maybe<SupportGroupsFields_Name_Read>;
  update?: Maybe<SupportGroupsFields_Name_Update>;
};

export type SupportGroupsFields_Name_Create = {
  __typename?: 'SupportGroupsFields_name_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Name_Delete = {
  __typename?: 'SupportGroupsFields_name_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Name_Read = {
  __typename?: 'SupportGroupsFields_name_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_Name_Update = {
  __typename?: 'SupportGroupsFields_name_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_UpdatedAt = {
  __typename?: 'SupportGroupsFields_updatedAt';
  create?: Maybe<SupportGroupsFields_UpdatedAt_Create>;
  delete?: Maybe<SupportGroupsFields_UpdatedAt_Delete>;
  read?: Maybe<SupportGroupsFields_UpdatedAt_Read>;
  update?: Maybe<SupportGroupsFields_UpdatedAt_Update>;
};

export type SupportGroupsFields_UpdatedAt_Create = {
  __typename?: 'SupportGroupsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_UpdatedAt_Delete = {
  __typename?: 'SupportGroupsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_UpdatedAt_Read = {
  __typename?: 'SupportGroupsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsFields_UpdatedAt_Update = {
  __typename?: 'SupportGroupsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type SupportGroupsReadAccess = {
  __typename?: 'SupportGroupsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsReadDocAccess = {
  __typename?: 'SupportGroupsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsUpdateAccess = {
  __typename?: 'SupportGroupsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type SupportGroupsUpdateDocAccess = {
  __typename?: 'SupportGroupsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TimeStruct = {
  __typename?: 'TimeStruct';
  hour?: Maybe<Scalars['Float']['output']>;
  minute?: Maybe<Scalars['Float']['output']>;
};

export type Topic = {
  __typename?: 'Topic';
  annualDate?: Maybe<DateStruct>;
  body: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  daysReached?: Maybe<Scalars['Float']['output']>;
  id: Scalars['Int']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Topic_AnnualDate__Day_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Topic_AnnualDate__Month_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Topic_Body_Operator = {
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
};

export type Topic_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Topic_DaysReached_Operator = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Float']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Float']['input']>;
  less_than?: InputMaybe<Scalars['Float']['input']>;
  less_than_equal?: InputMaybe<Scalars['Float']['input']>;
  not_equals?: InputMaybe<Scalars['Float']['input']>;
};

export type Topic_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type Topic_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Topic_Where = {
  AND?: InputMaybe<Array<InputMaybe<Topic_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Topic_Where_Or>>>;
  annualDate__day?: InputMaybe<Topic_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Topic_AnnualDate__Month_Operator>;
  body?: InputMaybe<Topic_Body_Operator>;
  createdAt?: InputMaybe<Topic_CreatedAt_Operator>;
  daysReached?: InputMaybe<Topic_DaysReached_Operator>;
  id?: InputMaybe<Topic_Id_Operator>;
  updatedAt?: InputMaybe<Topic_UpdatedAt_Operator>;
};

export type Topic_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<Topic_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Topic_Where_Or>>>;
  annualDate__day?: InputMaybe<Topic_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Topic_AnnualDate__Month_Operator>;
  body?: InputMaybe<Topic_Body_Operator>;
  createdAt?: InputMaybe<Topic_CreatedAt_Operator>;
  daysReached?: InputMaybe<Topic_DaysReached_Operator>;
  id?: InputMaybe<Topic_Id_Operator>;
  updatedAt?: InputMaybe<Topic_UpdatedAt_Operator>;
};

export type Topic_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<Topic_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<Topic_Where_Or>>>;
  annualDate__day?: InputMaybe<Topic_AnnualDate__Day_Operator>;
  annualDate__month?: InputMaybe<Topic_AnnualDate__Month_Operator>;
  body?: InputMaybe<Topic_Body_Operator>;
  createdAt?: InputMaybe<Topic_CreatedAt_Operator>;
  daysReached?: InputMaybe<Topic_DaysReached_Operator>;
  id?: InputMaybe<Topic_Id_Operator>;
  updatedAt?: InputMaybe<Topic_UpdatedAt_Operator>;
};

export type Topics = {
  __typename?: 'Topics';
  docs: Array<Topic>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type TopicsCreateAccess = {
  __typename?: 'TopicsCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsCreateDocAccess = {
  __typename?: 'TopicsCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsDeleteAccess = {
  __typename?: 'TopicsDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsDeleteDocAccess = {
  __typename?: 'TopicsDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsDocAccessFields = {
  __typename?: 'TopicsDocAccessFields';
  annualDate?: Maybe<TopicsDocAccessFields_AnnualDate>;
  body?: Maybe<TopicsDocAccessFields_Body>;
  createdAt?: Maybe<TopicsDocAccessFields_CreatedAt>;
  daysReached?: Maybe<TopicsDocAccessFields_DaysReached>;
  updatedAt?: Maybe<TopicsDocAccessFields_UpdatedAt>;
};

export type TopicsDocAccessFields_AnnualDate = {
  __typename?: 'TopicsDocAccessFields_annualDate';
  create?: Maybe<TopicsDocAccessFields_AnnualDate_Create>;
  delete?: Maybe<TopicsDocAccessFields_AnnualDate_Delete>;
  fields?: Maybe<TopicsDocAccessFields_AnnualDate_Fields>;
  read?: Maybe<TopicsDocAccessFields_AnnualDate_Read>;
  update?: Maybe<TopicsDocAccessFields_AnnualDate_Update>;
};

export type TopicsDocAccessFields_AnnualDate_Create = {
  __typename?: 'TopicsDocAccessFields_annualDate_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Delete = {
  __typename?: 'TopicsDocAccessFields_annualDate_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Fields = {
  __typename?: 'TopicsDocAccessFields_annualDate_Fields';
  day?: Maybe<TopicsDocAccessFields_AnnualDate_Day>;
  month?: Maybe<TopicsDocAccessFields_AnnualDate_Month>;
};

export type TopicsDocAccessFields_AnnualDate_Read = {
  __typename?: 'TopicsDocAccessFields_annualDate_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Update = {
  __typename?: 'TopicsDocAccessFields_annualDate_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Day = {
  __typename?: 'TopicsDocAccessFields_annualDate_day';
  create?: Maybe<TopicsDocAccessFields_AnnualDate_Day_Create>;
  delete?: Maybe<TopicsDocAccessFields_AnnualDate_Day_Delete>;
  read?: Maybe<TopicsDocAccessFields_AnnualDate_Day_Read>;
  update?: Maybe<TopicsDocAccessFields_AnnualDate_Day_Update>;
};

export type TopicsDocAccessFields_AnnualDate_Day_Create = {
  __typename?: 'TopicsDocAccessFields_annualDate_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Day_Delete = {
  __typename?: 'TopicsDocAccessFields_annualDate_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Day_Read = {
  __typename?: 'TopicsDocAccessFields_annualDate_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Day_Update = {
  __typename?: 'TopicsDocAccessFields_annualDate_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Month = {
  __typename?: 'TopicsDocAccessFields_annualDate_month';
  create?: Maybe<TopicsDocAccessFields_AnnualDate_Month_Create>;
  delete?: Maybe<TopicsDocAccessFields_AnnualDate_Month_Delete>;
  read?: Maybe<TopicsDocAccessFields_AnnualDate_Month_Read>;
  update?: Maybe<TopicsDocAccessFields_AnnualDate_Month_Update>;
};

export type TopicsDocAccessFields_AnnualDate_Month_Create = {
  __typename?: 'TopicsDocAccessFields_annualDate_month_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Month_Delete = {
  __typename?: 'TopicsDocAccessFields_annualDate_month_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Month_Read = {
  __typename?: 'TopicsDocAccessFields_annualDate_month_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_AnnualDate_Month_Update = {
  __typename?: 'TopicsDocAccessFields_annualDate_month_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_Body = {
  __typename?: 'TopicsDocAccessFields_body';
  create?: Maybe<TopicsDocAccessFields_Body_Create>;
  delete?: Maybe<TopicsDocAccessFields_Body_Delete>;
  read?: Maybe<TopicsDocAccessFields_Body_Read>;
  update?: Maybe<TopicsDocAccessFields_Body_Update>;
};

export type TopicsDocAccessFields_Body_Create = {
  __typename?: 'TopicsDocAccessFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_Body_Delete = {
  __typename?: 'TopicsDocAccessFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_Body_Read = {
  __typename?: 'TopicsDocAccessFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_Body_Update = {
  __typename?: 'TopicsDocAccessFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_CreatedAt = {
  __typename?: 'TopicsDocAccessFields_createdAt';
  create?: Maybe<TopicsDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<TopicsDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<TopicsDocAccessFields_CreatedAt_Read>;
  update?: Maybe<TopicsDocAccessFields_CreatedAt_Update>;
};

export type TopicsDocAccessFields_CreatedAt_Create = {
  __typename?: 'TopicsDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_CreatedAt_Delete = {
  __typename?: 'TopicsDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_CreatedAt_Read = {
  __typename?: 'TopicsDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_CreatedAt_Update = {
  __typename?: 'TopicsDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_DaysReached = {
  __typename?: 'TopicsDocAccessFields_daysReached';
  create?: Maybe<TopicsDocAccessFields_DaysReached_Create>;
  delete?: Maybe<TopicsDocAccessFields_DaysReached_Delete>;
  read?: Maybe<TopicsDocAccessFields_DaysReached_Read>;
  update?: Maybe<TopicsDocAccessFields_DaysReached_Update>;
};

export type TopicsDocAccessFields_DaysReached_Create = {
  __typename?: 'TopicsDocAccessFields_daysReached_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_DaysReached_Delete = {
  __typename?: 'TopicsDocAccessFields_daysReached_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_DaysReached_Read = {
  __typename?: 'TopicsDocAccessFields_daysReached_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_DaysReached_Update = {
  __typename?: 'TopicsDocAccessFields_daysReached_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_UpdatedAt = {
  __typename?: 'TopicsDocAccessFields_updatedAt';
  create?: Maybe<TopicsDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<TopicsDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<TopicsDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<TopicsDocAccessFields_UpdatedAt_Update>;
};

export type TopicsDocAccessFields_UpdatedAt_Create = {
  __typename?: 'TopicsDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'TopicsDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_UpdatedAt_Read = {
  __typename?: 'TopicsDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsDocAccessFields_UpdatedAt_Update = {
  __typename?: 'TopicsDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields = {
  __typename?: 'TopicsFields';
  annualDate?: Maybe<TopicsFields_AnnualDate>;
  body?: Maybe<TopicsFields_Body>;
  createdAt?: Maybe<TopicsFields_CreatedAt>;
  daysReached?: Maybe<TopicsFields_DaysReached>;
  updatedAt?: Maybe<TopicsFields_UpdatedAt>;
};

export type TopicsFields_AnnualDate = {
  __typename?: 'TopicsFields_annualDate';
  create?: Maybe<TopicsFields_AnnualDate_Create>;
  delete?: Maybe<TopicsFields_AnnualDate_Delete>;
  fields?: Maybe<TopicsFields_AnnualDate_Fields>;
  read?: Maybe<TopicsFields_AnnualDate_Read>;
  update?: Maybe<TopicsFields_AnnualDate_Update>;
};

export type TopicsFields_AnnualDate_Create = {
  __typename?: 'TopicsFields_annualDate_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Delete = {
  __typename?: 'TopicsFields_annualDate_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Fields = {
  __typename?: 'TopicsFields_annualDate_Fields';
  day?: Maybe<TopicsFields_AnnualDate_Day>;
  month?: Maybe<TopicsFields_AnnualDate_Month>;
};

export type TopicsFields_AnnualDate_Read = {
  __typename?: 'TopicsFields_annualDate_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Update = {
  __typename?: 'TopicsFields_annualDate_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Day = {
  __typename?: 'TopicsFields_annualDate_day';
  create?: Maybe<TopicsFields_AnnualDate_Day_Create>;
  delete?: Maybe<TopicsFields_AnnualDate_Day_Delete>;
  read?: Maybe<TopicsFields_AnnualDate_Day_Read>;
  update?: Maybe<TopicsFields_AnnualDate_Day_Update>;
};

export type TopicsFields_AnnualDate_Day_Create = {
  __typename?: 'TopicsFields_annualDate_day_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Day_Delete = {
  __typename?: 'TopicsFields_annualDate_day_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Day_Read = {
  __typename?: 'TopicsFields_annualDate_day_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Day_Update = {
  __typename?: 'TopicsFields_annualDate_day_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Month = {
  __typename?: 'TopicsFields_annualDate_month';
  create?: Maybe<TopicsFields_AnnualDate_Month_Create>;
  delete?: Maybe<TopicsFields_AnnualDate_Month_Delete>;
  read?: Maybe<TopicsFields_AnnualDate_Month_Read>;
  update?: Maybe<TopicsFields_AnnualDate_Month_Update>;
};

export type TopicsFields_AnnualDate_Month_Create = {
  __typename?: 'TopicsFields_annualDate_month_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Month_Delete = {
  __typename?: 'TopicsFields_annualDate_month_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Month_Read = {
  __typename?: 'TopicsFields_annualDate_month_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_AnnualDate_Month_Update = {
  __typename?: 'TopicsFields_annualDate_month_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_Body = {
  __typename?: 'TopicsFields_body';
  create?: Maybe<TopicsFields_Body_Create>;
  delete?: Maybe<TopicsFields_Body_Delete>;
  read?: Maybe<TopicsFields_Body_Read>;
  update?: Maybe<TopicsFields_Body_Update>;
};

export type TopicsFields_Body_Create = {
  __typename?: 'TopicsFields_body_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_Body_Delete = {
  __typename?: 'TopicsFields_body_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_Body_Read = {
  __typename?: 'TopicsFields_body_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_Body_Update = {
  __typename?: 'TopicsFields_body_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_CreatedAt = {
  __typename?: 'TopicsFields_createdAt';
  create?: Maybe<TopicsFields_CreatedAt_Create>;
  delete?: Maybe<TopicsFields_CreatedAt_Delete>;
  read?: Maybe<TopicsFields_CreatedAt_Read>;
  update?: Maybe<TopicsFields_CreatedAt_Update>;
};

export type TopicsFields_CreatedAt_Create = {
  __typename?: 'TopicsFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_CreatedAt_Delete = {
  __typename?: 'TopicsFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_CreatedAt_Read = {
  __typename?: 'TopicsFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_CreatedAt_Update = {
  __typename?: 'TopicsFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_DaysReached = {
  __typename?: 'TopicsFields_daysReached';
  create?: Maybe<TopicsFields_DaysReached_Create>;
  delete?: Maybe<TopicsFields_DaysReached_Delete>;
  read?: Maybe<TopicsFields_DaysReached_Read>;
  update?: Maybe<TopicsFields_DaysReached_Update>;
};

export type TopicsFields_DaysReached_Create = {
  __typename?: 'TopicsFields_daysReached_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_DaysReached_Delete = {
  __typename?: 'TopicsFields_daysReached_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_DaysReached_Read = {
  __typename?: 'TopicsFields_daysReached_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_DaysReached_Update = {
  __typename?: 'TopicsFields_daysReached_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_UpdatedAt = {
  __typename?: 'TopicsFields_updatedAt';
  create?: Maybe<TopicsFields_UpdatedAt_Create>;
  delete?: Maybe<TopicsFields_UpdatedAt_Delete>;
  read?: Maybe<TopicsFields_UpdatedAt_Read>;
  update?: Maybe<TopicsFields_UpdatedAt_Update>;
};

export type TopicsFields_UpdatedAt_Create = {
  __typename?: 'TopicsFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_UpdatedAt_Delete = {
  __typename?: 'TopicsFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_UpdatedAt_Read = {
  __typename?: 'TopicsFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type TopicsFields_UpdatedAt_Update = {
  __typename?: 'TopicsFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type TopicsReadAccess = {
  __typename?: 'TopicsReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsReadDocAccess = {
  __typename?: 'TopicsReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsUpdateAccess = {
  __typename?: 'TopicsUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type TopicsUpdateDocAccess = {
  __typename?: 'TopicsUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type User = {
  __typename?: 'User';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['EmailAddress']['output'];
  hash?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  lockUntil?: Maybe<Scalars['DateTime']['output']>;
  loginAttempts?: Maybe<Scalars['Float']['output']>;
  resetPasswordExpiration?: Maybe<Scalars['DateTime']['output']>;
  resetPasswordToken?: Maybe<Scalars['String']['output']>;
  salt?: Maybe<Scalars['String']['output']>;
  sessions?: Maybe<Array<User_Sessions>>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type User_Sessions = {
  __typename?: 'User_Sessions';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['String']['output']>;
};

export type User_CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type User_Email_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['EmailAddress']['input']>>>;
  contains?: InputMaybe<Scalars['EmailAddress']['input']>;
  equals?: InputMaybe<Scalars['EmailAddress']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['EmailAddress']['input']>>>;
  like?: InputMaybe<Scalars['EmailAddress']['input']>;
  not_equals?: InputMaybe<Scalars['EmailAddress']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['EmailAddress']['input']>>>;
};

export type User_Id_Operator = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['Int']['input']>;
  greater_than_equal?: InputMaybe<Scalars['Int']['input']>;
  less_than?: InputMaybe<Scalars['Int']['input']>;
  less_than_equal?: InputMaybe<Scalars['Int']['input']>;
  not_equals?: InputMaybe<Scalars['Int']['input']>;
};

export type User_Sessions__CreatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type User_Sessions__ExpiresAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type User_Sessions__Id_Operator = {
  all?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  like?: InputMaybe<Scalars['String']['input']>;
  not_equals?: InputMaybe<Scalars['String']['input']>;
  not_in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type User_UpdatedAt_Operator = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  exists?: InputMaybe<Scalars['Boolean']['input']>;
  greater_than?: InputMaybe<Scalars['DateTime']['input']>;
  greater_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  less_than?: InputMaybe<Scalars['DateTime']['input']>;
  less_than_equal?: InputMaybe<Scalars['DateTime']['input']>;
  like?: InputMaybe<Scalars['DateTime']['input']>;
  not_equals?: InputMaybe<Scalars['DateTime']['input']>;
};

export type User_Where = {
  AND?: InputMaybe<Array<InputMaybe<User_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<User_Where_Or>>>;
  createdAt?: InputMaybe<User_CreatedAt_Operator>;
  email?: InputMaybe<User_Email_Operator>;
  id?: InputMaybe<User_Id_Operator>;
  sessions__createdAt?: InputMaybe<User_Sessions__CreatedAt_Operator>;
  sessions__expiresAt?: InputMaybe<User_Sessions__ExpiresAt_Operator>;
  sessions__id?: InputMaybe<User_Sessions__Id_Operator>;
  updatedAt?: InputMaybe<User_UpdatedAt_Operator>;
};

export type User_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<User_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<User_Where_Or>>>;
  createdAt?: InputMaybe<User_CreatedAt_Operator>;
  email?: InputMaybe<User_Email_Operator>;
  id?: InputMaybe<User_Id_Operator>;
  sessions__createdAt?: InputMaybe<User_Sessions__CreatedAt_Operator>;
  sessions__expiresAt?: InputMaybe<User_Sessions__ExpiresAt_Operator>;
  sessions__id?: InputMaybe<User_Sessions__Id_Operator>;
  updatedAt?: InputMaybe<User_UpdatedAt_Operator>;
};

export type User_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<User_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<User_Where_Or>>>;
  createdAt?: InputMaybe<User_CreatedAt_Operator>;
  email?: InputMaybe<User_Email_Operator>;
  id?: InputMaybe<User_Id_Operator>;
  sessions__createdAt?: InputMaybe<User_Sessions__CreatedAt_Operator>;
  sessions__expiresAt?: InputMaybe<User_Sessions__ExpiresAt_Operator>;
  sessions__id?: InputMaybe<User_Sessions__Id_Operator>;
  updatedAt?: InputMaybe<User_UpdatedAt_Operator>;
};

export type Users = {
  __typename?: 'Users';
  docs: Array<User>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPrevPage: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  nextPage?: Maybe<Scalars['Int']['output']>;
  offset?: Maybe<Scalars['Int']['output']>;
  page: Scalars['Int']['output'];
  pagingCounter: Scalars['Int']['output'];
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type UsersCreateAccess = {
  __typename?: 'UsersCreateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersCreateDocAccess = {
  __typename?: 'UsersCreateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersDeleteAccess = {
  __typename?: 'UsersDeleteAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersDeleteDocAccess = {
  __typename?: 'UsersDeleteDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersDocAccessFields = {
  __typename?: 'UsersDocAccessFields';
  createdAt?: Maybe<UsersDocAccessFields_CreatedAt>;
  email?: Maybe<UsersDocAccessFields_Email>;
  sessions?: Maybe<UsersDocAccessFields_Sessions>;
  updatedAt?: Maybe<UsersDocAccessFields_UpdatedAt>;
};

export type UsersDocAccessFields_CreatedAt = {
  __typename?: 'UsersDocAccessFields_createdAt';
  create?: Maybe<UsersDocAccessFields_CreatedAt_Create>;
  delete?: Maybe<UsersDocAccessFields_CreatedAt_Delete>;
  read?: Maybe<UsersDocAccessFields_CreatedAt_Read>;
  update?: Maybe<UsersDocAccessFields_CreatedAt_Update>;
};

export type UsersDocAccessFields_CreatedAt_Create = {
  __typename?: 'UsersDocAccessFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_CreatedAt_Delete = {
  __typename?: 'UsersDocAccessFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_CreatedAt_Read = {
  __typename?: 'UsersDocAccessFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_CreatedAt_Update = {
  __typename?: 'UsersDocAccessFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Email = {
  __typename?: 'UsersDocAccessFields_email';
  create?: Maybe<UsersDocAccessFields_Email_Create>;
  delete?: Maybe<UsersDocAccessFields_Email_Delete>;
  read?: Maybe<UsersDocAccessFields_Email_Read>;
  update?: Maybe<UsersDocAccessFields_Email_Update>;
};

export type UsersDocAccessFields_Email_Create = {
  __typename?: 'UsersDocAccessFields_email_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Email_Delete = {
  __typename?: 'UsersDocAccessFields_email_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Email_Read = {
  __typename?: 'UsersDocAccessFields_email_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Email_Update = {
  __typename?: 'UsersDocAccessFields_email_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions = {
  __typename?: 'UsersDocAccessFields_sessions';
  create?: Maybe<UsersDocAccessFields_Sessions_Create>;
  delete?: Maybe<UsersDocAccessFields_Sessions_Delete>;
  fields?: Maybe<UsersDocAccessFields_Sessions_Fields>;
  read?: Maybe<UsersDocAccessFields_Sessions_Read>;
  update?: Maybe<UsersDocAccessFields_Sessions_Update>;
};

export type UsersDocAccessFields_Sessions_Create = {
  __typename?: 'UsersDocAccessFields_sessions_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Delete = {
  __typename?: 'UsersDocAccessFields_sessions_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Fields = {
  __typename?: 'UsersDocAccessFields_sessions_Fields';
  createdAt?: Maybe<UsersDocAccessFields_Sessions_CreatedAt>;
  expiresAt?: Maybe<UsersDocAccessFields_Sessions_ExpiresAt>;
  id?: Maybe<UsersDocAccessFields_Sessions_Id>;
};

export type UsersDocAccessFields_Sessions_Read = {
  __typename?: 'UsersDocAccessFields_sessions_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Update = {
  __typename?: 'UsersDocAccessFields_sessions_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_CreatedAt = {
  __typename?: 'UsersDocAccessFields_sessions_createdAt';
  create?: Maybe<UsersDocAccessFields_Sessions_CreatedAt_Create>;
  delete?: Maybe<UsersDocAccessFields_Sessions_CreatedAt_Delete>;
  read?: Maybe<UsersDocAccessFields_Sessions_CreatedAt_Read>;
  update?: Maybe<UsersDocAccessFields_Sessions_CreatedAt_Update>;
};

export type UsersDocAccessFields_Sessions_CreatedAt_Create = {
  __typename?: 'UsersDocAccessFields_sessions_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_CreatedAt_Delete = {
  __typename?: 'UsersDocAccessFields_sessions_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_CreatedAt_Read = {
  __typename?: 'UsersDocAccessFields_sessions_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_CreatedAt_Update = {
  __typename?: 'UsersDocAccessFields_sessions_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_ExpiresAt = {
  __typename?: 'UsersDocAccessFields_sessions_expiresAt';
  create?: Maybe<UsersDocAccessFields_Sessions_ExpiresAt_Create>;
  delete?: Maybe<UsersDocAccessFields_Sessions_ExpiresAt_Delete>;
  read?: Maybe<UsersDocAccessFields_Sessions_ExpiresAt_Read>;
  update?: Maybe<UsersDocAccessFields_Sessions_ExpiresAt_Update>;
};

export type UsersDocAccessFields_Sessions_ExpiresAt_Create = {
  __typename?: 'UsersDocAccessFields_sessions_expiresAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_ExpiresAt_Delete = {
  __typename?: 'UsersDocAccessFields_sessions_expiresAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_ExpiresAt_Read = {
  __typename?: 'UsersDocAccessFields_sessions_expiresAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_ExpiresAt_Update = {
  __typename?: 'UsersDocAccessFields_sessions_expiresAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Id = {
  __typename?: 'UsersDocAccessFields_sessions_id';
  create?: Maybe<UsersDocAccessFields_Sessions_Id_Create>;
  delete?: Maybe<UsersDocAccessFields_Sessions_Id_Delete>;
  read?: Maybe<UsersDocAccessFields_Sessions_Id_Read>;
  update?: Maybe<UsersDocAccessFields_Sessions_Id_Update>;
};

export type UsersDocAccessFields_Sessions_Id_Create = {
  __typename?: 'UsersDocAccessFields_sessions_id_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Id_Delete = {
  __typename?: 'UsersDocAccessFields_sessions_id_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Id_Read = {
  __typename?: 'UsersDocAccessFields_sessions_id_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_Sessions_Id_Update = {
  __typename?: 'UsersDocAccessFields_sessions_id_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_UpdatedAt = {
  __typename?: 'UsersDocAccessFields_updatedAt';
  create?: Maybe<UsersDocAccessFields_UpdatedAt_Create>;
  delete?: Maybe<UsersDocAccessFields_UpdatedAt_Delete>;
  read?: Maybe<UsersDocAccessFields_UpdatedAt_Read>;
  update?: Maybe<UsersDocAccessFields_UpdatedAt_Update>;
};

export type UsersDocAccessFields_UpdatedAt_Create = {
  __typename?: 'UsersDocAccessFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_UpdatedAt_Delete = {
  __typename?: 'UsersDocAccessFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_UpdatedAt_Read = {
  __typename?: 'UsersDocAccessFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersDocAccessFields_UpdatedAt_Update = {
  __typename?: 'UsersDocAccessFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields = {
  __typename?: 'UsersFields';
  createdAt?: Maybe<UsersFields_CreatedAt>;
  email?: Maybe<UsersFields_Email>;
  sessions?: Maybe<UsersFields_Sessions>;
  updatedAt?: Maybe<UsersFields_UpdatedAt>;
};

export type UsersFields_CreatedAt = {
  __typename?: 'UsersFields_createdAt';
  create?: Maybe<UsersFields_CreatedAt_Create>;
  delete?: Maybe<UsersFields_CreatedAt_Delete>;
  read?: Maybe<UsersFields_CreatedAt_Read>;
  update?: Maybe<UsersFields_CreatedAt_Update>;
};

export type UsersFields_CreatedAt_Create = {
  __typename?: 'UsersFields_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_CreatedAt_Delete = {
  __typename?: 'UsersFields_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_CreatedAt_Read = {
  __typename?: 'UsersFields_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_CreatedAt_Update = {
  __typename?: 'UsersFields_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Email = {
  __typename?: 'UsersFields_email';
  create?: Maybe<UsersFields_Email_Create>;
  delete?: Maybe<UsersFields_Email_Delete>;
  read?: Maybe<UsersFields_Email_Read>;
  update?: Maybe<UsersFields_Email_Update>;
};

export type UsersFields_Email_Create = {
  __typename?: 'UsersFields_email_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Email_Delete = {
  __typename?: 'UsersFields_email_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Email_Read = {
  __typename?: 'UsersFields_email_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Email_Update = {
  __typename?: 'UsersFields_email_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions = {
  __typename?: 'UsersFields_sessions';
  create?: Maybe<UsersFields_Sessions_Create>;
  delete?: Maybe<UsersFields_Sessions_Delete>;
  fields?: Maybe<UsersFields_Sessions_Fields>;
  read?: Maybe<UsersFields_Sessions_Read>;
  update?: Maybe<UsersFields_Sessions_Update>;
};

export type UsersFields_Sessions_Create = {
  __typename?: 'UsersFields_sessions_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Delete = {
  __typename?: 'UsersFields_sessions_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Fields = {
  __typename?: 'UsersFields_sessions_Fields';
  createdAt?: Maybe<UsersFields_Sessions_CreatedAt>;
  expiresAt?: Maybe<UsersFields_Sessions_ExpiresAt>;
  id?: Maybe<UsersFields_Sessions_Id>;
};

export type UsersFields_Sessions_Read = {
  __typename?: 'UsersFields_sessions_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Update = {
  __typename?: 'UsersFields_sessions_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_CreatedAt = {
  __typename?: 'UsersFields_sessions_createdAt';
  create?: Maybe<UsersFields_Sessions_CreatedAt_Create>;
  delete?: Maybe<UsersFields_Sessions_CreatedAt_Delete>;
  read?: Maybe<UsersFields_Sessions_CreatedAt_Read>;
  update?: Maybe<UsersFields_Sessions_CreatedAt_Update>;
};

export type UsersFields_Sessions_CreatedAt_Create = {
  __typename?: 'UsersFields_sessions_createdAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_CreatedAt_Delete = {
  __typename?: 'UsersFields_sessions_createdAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_CreatedAt_Read = {
  __typename?: 'UsersFields_sessions_createdAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_CreatedAt_Update = {
  __typename?: 'UsersFields_sessions_createdAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_ExpiresAt = {
  __typename?: 'UsersFields_sessions_expiresAt';
  create?: Maybe<UsersFields_Sessions_ExpiresAt_Create>;
  delete?: Maybe<UsersFields_Sessions_ExpiresAt_Delete>;
  read?: Maybe<UsersFields_Sessions_ExpiresAt_Read>;
  update?: Maybe<UsersFields_Sessions_ExpiresAt_Update>;
};

export type UsersFields_Sessions_ExpiresAt_Create = {
  __typename?: 'UsersFields_sessions_expiresAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_ExpiresAt_Delete = {
  __typename?: 'UsersFields_sessions_expiresAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_ExpiresAt_Read = {
  __typename?: 'UsersFields_sessions_expiresAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_ExpiresAt_Update = {
  __typename?: 'UsersFields_sessions_expiresAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Id = {
  __typename?: 'UsersFields_sessions_id';
  create?: Maybe<UsersFields_Sessions_Id_Create>;
  delete?: Maybe<UsersFields_Sessions_Id_Delete>;
  read?: Maybe<UsersFields_Sessions_Id_Read>;
  update?: Maybe<UsersFields_Sessions_Id_Update>;
};

export type UsersFields_Sessions_Id_Create = {
  __typename?: 'UsersFields_sessions_id_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Id_Delete = {
  __typename?: 'UsersFields_sessions_id_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Id_Read = {
  __typename?: 'UsersFields_sessions_id_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_Sessions_Id_Update = {
  __typename?: 'UsersFields_sessions_id_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_UpdatedAt = {
  __typename?: 'UsersFields_updatedAt';
  create?: Maybe<UsersFields_UpdatedAt_Create>;
  delete?: Maybe<UsersFields_UpdatedAt_Delete>;
  read?: Maybe<UsersFields_UpdatedAt_Read>;
  update?: Maybe<UsersFields_UpdatedAt_Update>;
};

export type UsersFields_UpdatedAt_Create = {
  __typename?: 'UsersFields_updatedAt_Create';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_UpdatedAt_Delete = {
  __typename?: 'UsersFields_updatedAt_Delete';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_UpdatedAt_Read = {
  __typename?: 'UsersFields_updatedAt_Read';
  permission: Scalars['Boolean']['output'];
};

export type UsersFields_UpdatedAt_Update = {
  __typename?: 'UsersFields_updatedAt_Update';
  permission: Scalars['Boolean']['output'];
};

export type UsersReadAccess = {
  __typename?: 'UsersReadAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersReadDocAccess = {
  __typename?: 'UsersReadDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersUnlockAccess = {
  __typename?: 'UsersUnlockAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersUnlockDocAccess = {
  __typename?: 'UsersUnlockDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersUpdateAccess = {
  __typename?: 'UsersUpdateAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type UsersUpdateDocAccess = {
  __typename?: 'UsersUpdateDocAccess';
  permission: Scalars['Boolean']['output'];
  where?: Maybe<Scalars['JSONObject']['output']>;
};

export type CardSetAccess = {
  __typename?: 'cardSetAccess';
  fields?: Maybe<CardSetFields>;
  read?: Maybe<CardSetReadAccess>;
  update?: Maybe<CardSetUpdateAccess>;
};

export type CardSetDocAccess = {
  __typename?: 'cardSetDocAccess';
  fields?: Maybe<CardSetDocAccessFields>;
  read?: Maybe<CardSetReadDocAccess>;
  update?: Maybe<CardSetUpdateDocAccess>;
};

export type CardsAccess = {
  __typename?: 'cardsAccess';
  create?: Maybe<CardsCreateAccess>;
  delete?: Maybe<CardsDeleteAccess>;
  fields?: Maybe<CardsFields>;
  read?: Maybe<CardsReadAccess>;
  update?: Maybe<CardsUpdateAccess>;
};

export type CardsDocAccess = {
  __typename?: 'cardsDocAccess';
  create?: Maybe<CardsCreateDocAccess>;
  delete?: Maybe<CardsDeleteDocAccess>;
  fields?: Maybe<CardsDocAccessFields>;
  read?: Maybe<CardsReadDocAccess>;
  update?: Maybe<CardsUpdateDocAccess>;
};

export type CitiesAccess = {
  __typename?: 'citiesAccess';
  create?: Maybe<CitiesCreateAccess>;
  delete?: Maybe<CitiesDeleteAccess>;
  fields?: Maybe<CitiesFields>;
  read?: Maybe<CitiesReadAccess>;
  update?: Maybe<CitiesUpdateAccess>;
};

export type CitiesDocAccess = {
  __typename?: 'citiesDocAccess';
  create?: Maybe<CitiesCreateDocAccess>;
  delete?: Maybe<CitiesDeleteDocAccess>;
  fields?: Maybe<CitiesDocAccessFields>;
  read?: Maybe<CitiesReadDocAccess>;
  update?: Maybe<CitiesUpdateDocAccess>;
};

export type CountCards = {
  __typename?: 'countCards';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountCities = {
  __typename?: 'countCities';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountLocations = {
  __typename?: 'countLocations';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountPayloadLockedDocuments = {
  __typename?: 'countPayloadLockedDocuments';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountPayloadPreferences = {
  __typename?: 'countPayloadPreferences';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountQuotes = {
  __typename?: 'countQuotes';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountSupportGroupEvents = {
  __typename?: 'countSupportGroupEvents';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountSupportGroups = {
  __typename?: 'countSupportGroups';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountTopics = {
  __typename?: 'countTopics';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type CountUsers = {
  __typename?: 'countUsers';
  totalDocs?: Maybe<Scalars['Int']['output']>;
};

export type FallbackPublicationsAccess = {
  __typename?: 'fallbackPublicationsAccess';
  fields?: Maybe<FallbackPublicationsFields>;
  read?: Maybe<FallbackPublicationsReadAccess>;
  update?: Maybe<FallbackPublicationsUpdateAccess>;
};

export type FallbackPublicationsDocAccess = {
  __typename?: 'fallbackPublicationsDocAccess';
  fields?: Maybe<FallbackPublicationsDocAccessFields>;
  read?: Maybe<FallbackPublicationsReadDocAccess>;
  update?: Maybe<FallbackPublicationsUpdateDocAccess>;
};

export type LocationsAccess = {
  __typename?: 'locationsAccess';
  create?: Maybe<LocationsCreateAccess>;
  delete?: Maybe<LocationsDeleteAccess>;
  fields?: Maybe<LocationsFields>;
  read?: Maybe<LocationsReadAccess>;
  update?: Maybe<LocationsUpdateAccess>;
};

export type LocationsDocAccess = {
  __typename?: 'locationsDocAccess';
  create?: Maybe<LocationsCreateDocAccess>;
  delete?: Maybe<LocationsDeleteDocAccess>;
  fields?: Maybe<LocationsDocAccessFields>;
  read?: Maybe<LocationsReadDocAccess>;
  update?: Maybe<LocationsUpdateDocAccess>;
};

export type MutationCardInput = {
  backgroundColor: Scalars['String']['input'];
  body: Scalars['String']['input'];
  borderColor: Scalars['String']['input'];
  createdAt?: InputMaybe<Scalars['String']['input']>;
  textColor: Scalars['String']['input'];
  title: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCardSetInput = {
  cards?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCardUpdateInput = {
  backgroundColor?: InputMaybe<Scalars['String']['input']>;
  body?: InputMaybe<Scalars['String']['input']>;
  borderColor?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  textColor?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCityInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  idString?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  phoneNumberDescription: Scalars['String']['input'];
  timezone: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCityUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  idString?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  phoneNumberDescription?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationFallbackPublicationInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  quote?: InputMaybe<Scalars['Int']['input']>;
  topic?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationLocationInput = {
  apartmentOrOffice?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['Int']['input']>;
  comment?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  entrance?: InputMaybe<Scalars['String']['input']>;
  floor?: InputMaybe<Scalars['String']['input']>;
  house: Scalars['String']['input'];
  intercomCode?: InputMaybe<Scalars['String']['input']>;
  street: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationLocationUpdateInput = {
  apartmentOrOffice?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['Int']['input']>;
  comment?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  entrance?: InputMaybe<Scalars['String']['input']>;
  floor?: InputMaybe<Scalars['String']['input']>;
  house?: InputMaybe<Scalars['String']['input']>;
  intercomCode?: InputMaybe<Scalars['String']['input']>;
  street?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationPayloadLockedDocumentInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<PayloadLockedDocument_DocumentRelationshipInput>;
  globalSlug?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<PayloadLockedDocument_UserRelationshipInput>;
};

export type MutationPayloadLockedDocumentUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<PayloadLockedDocumentUpdate_DocumentRelationshipInput>;
  globalSlug?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<PayloadLockedDocumentUpdate_UserRelationshipInput>;
};

export type MutationPayloadPreferenceInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<PayloadPreference_UserRelationshipInput>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export type MutationPayloadPreferenceUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<PayloadPreferenceUpdate_UserRelationshipInput>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export type MutationQuoteInput = {
  annualDate?: InputMaybe<MutationQuote_AnnualDateInput>;
  body: Scalars['String']['input'];
  createdAt?: InputMaybe<Scalars['String']['input']>;
  daysReached?: InputMaybe<Scalars['Float']['input']>;
  source: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationQuoteUpdateInput = {
  annualDate?: InputMaybe<MutationQuoteUpdate_AnnualDateInput>;
  body?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  daysReached?: InputMaybe<Scalars['Float']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationQuoteUpdate_AnnualDateInput = {
  day?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Float']['input']>;
};

export type MutationQuote_AnnualDateInput = {
  day?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Float']['input']>;
};

export type MutationSupportGroupEventInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  day: Scalars['Float']['input'];
  duration: Scalars['Float']['input'];
  sequence: Scalars['Float']['input'];
  start?: InputMaybe<MutationSupportGroupEvent_StartInput>;
  supportGroup?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationSupportGroupEventUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  day?: InputMaybe<Scalars['Float']['input']>;
  duration?: InputMaybe<Scalars['Float']['input']>;
  sequence?: InputMaybe<Scalars['Float']['input']>;
  start?: InputMaybe<MutationSupportGroupEventUpdate_StartInput>;
  supportGroup?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationSupportGroupEventUpdate_StartInput = {
  hour: Scalars['Float']['input'];
  minute: Scalars['Float']['input'];
};

export type MutationSupportGroupEvent_StartInput = {
  hour: Scalars['Float']['input'];
  minute: Scalars['Float']['input'];
};

export type MutationSupportGroupInput = {
  _supportGroups_supportGroups_order?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationSupportGroupUpdateInput = {
  _supportGroups_supportGroups_order?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationTopicInput = {
  annualDate?: InputMaybe<MutationTopic_AnnualDateInput>;
  body: Scalars['String']['input'];
  createdAt?: InputMaybe<Scalars['String']['input']>;
  daysReached?: InputMaybe<Scalars['Float']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationTopicUpdateInput = {
  annualDate?: InputMaybe<MutationTopicUpdate_AnnualDateInput>;
  body?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['String']['input']>;
  daysReached?: InputMaybe<Scalars['Float']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationTopicUpdate_AnnualDateInput = {
  day?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Float']['input']>;
};

export type MutationTopic_AnnualDateInput = {
  day?: InputMaybe<Scalars['Float']['input']>;
  month?: InputMaybe<Scalars['Float']['input']>;
};

export type MutationUserInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  hash?: InputMaybe<Scalars['String']['input']>;
  lockUntil?: InputMaybe<Scalars['String']['input']>;
  loginAttempts?: InputMaybe<Scalars['Float']['input']>;
  password: Scalars['String']['input'];
  resetPasswordExpiration?: InputMaybe<Scalars['String']['input']>;
  resetPasswordToken?: InputMaybe<Scalars['String']['input']>;
  salt?: InputMaybe<Scalars['String']['input']>;
  sessions?: InputMaybe<Array<InputMaybe<MutationUser_SessionsInput>>>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationUserUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  hash?: InputMaybe<Scalars['String']['input']>;
  lockUntil?: InputMaybe<Scalars['String']['input']>;
  loginAttempts?: InputMaybe<Scalars['Float']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  resetPasswordExpiration?: InputMaybe<Scalars['String']['input']>;
  resetPasswordToken?: InputMaybe<Scalars['String']['input']>;
  salt?: InputMaybe<Scalars['String']['input']>;
  sessions?: InputMaybe<Array<InputMaybe<MutationUserUpdate_SessionsInput>>>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationUserUpdate_SessionsInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  expiresAt: Scalars['String']['input'];
  id: Scalars['String']['input'];
};

export type MutationUser_SessionsInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  expiresAt: Scalars['String']['input'];
  id: Scalars['String']['input'];
};

export type Payload_Locked_DocumentsAccess = {
  __typename?: 'payload_locked_documentsAccess';
  create?: Maybe<PayloadLockedDocumentsCreateAccess>;
  delete?: Maybe<PayloadLockedDocumentsDeleteAccess>;
  fields?: Maybe<PayloadLockedDocumentsFields>;
  read?: Maybe<PayloadLockedDocumentsReadAccess>;
  update?: Maybe<PayloadLockedDocumentsUpdateAccess>;
};

export type Payload_Locked_DocumentsDocAccess = {
  __typename?: 'payload_locked_documentsDocAccess';
  create?: Maybe<PayloadLockedDocumentsCreateDocAccess>;
  delete?: Maybe<PayloadLockedDocumentsDeleteDocAccess>;
  fields?: Maybe<PayloadLockedDocumentsDocAccessFields>;
  read?: Maybe<PayloadLockedDocumentsReadDocAccess>;
  update?: Maybe<PayloadLockedDocumentsUpdateDocAccess>;
};

export type Payload_PreferencesAccess = {
  __typename?: 'payload_preferencesAccess';
  create?: Maybe<PayloadPreferencesCreateAccess>;
  delete?: Maybe<PayloadPreferencesDeleteAccess>;
  fields?: Maybe<PayloadPreferencesFields>;
  read?: Maybe<PayloadPreferencesReadAccess>;
  update?: Maybe<PayloadPreferencesUpdateAccess>;
};

export type Payload_PreferencesDocAccess = {
  __typename?: 'payload_preferencesDocAccess';
  create?: Maybe<PayloadPreferencesCreateDocAccess>;
  delete?: Maybe<PayloadPreferencesDeleteDocAccess>;
  fields?: Maybe<PayloadPreferencesDocAccessFields>;
  read?: Maybe<PayloadPreferencesReadDocAccess>;
  update?: Maybe<PayloadPreferencesUpdateDocAccess>;
};

export type QuotesAccess = {
  __typename?: 'quotesAccess';
  create?: Maybe<QuotesCreateAccess>;
  delete?: Maybe<QuotesDeleteAccess>;
  fields?: Maybe<QuotesFields>;
  read?: Maybe<QuotesReadAccess>;
  update?: Maybe<QuotesUpdateAccess>;
};

export type QuotesDocAccess = {
  __typename?: 'quotesDocAccess';
  create?: Maybe<QuotesCreateDocAccess>;
  delete?: Maybe<QuotesDeleteDocAccess>;
  fields?: Maybe<QuotesDocAccessFields>;
  read?: Maybe<QuotesReadDocAccess>;
  update?: Maybe<QuotesUpdateDocAccess>;
};

export type SupportGroupEventsAccess = {
  __typename?: 'supportGroupEventsAccess';
  create?: Maybe<SupportGroupEventsCreateAccess>;
  delete?: Maybe<SupportGroupEventsDeleteAccess>;
  fields?: Maybe<SupportGroupEventsFields>;
  read?: Maybe<SupportGroupEventsReadAccess>;
  update?: Maybe<SupportGroupEventsUpdateAccess>;
};

export type SupportGroupEventsDocAccess = {
  __typename?: 'supportGroupEventsDocAccess';
  create?: Maybe<SupportGroupEventsCreateDocAccess>;
  delete?: Maybe<SupportGroupEventsDeleteDocAccess>;
  fields?: Maybe<SupportGroupEventsDocAccessFields>;
  read?: Maybe<SupportGroupEventsReadDocAccess>;
  update?: Maybe<SupportGroupEventsUpdateDocAccess>;
};

export type SupportGroupsAccess = {
  __typename?: 'supportGroupsAccess';
  create?: Maybe<SupportGroupsCreateAccess>;
  delete?: Maybe<SupportGroupsDeleteAccess>;
  fields?: Maybe<SupportGroupsFields>;
  read?: Maybe<SupportGroupsReadAccess>;
  update?: Maybe<SupportGroupsUpdateAccess>;
};

export type SupportGroupsDocAccess = {
  __typename?: 'supportGroupsDocAccess';
  create?: Maybe<SupportGroupsCreateDocAccess>;
  delete?: Maybe<SupportGroupsDeleteDocAccess>;
  fields?: Maybe<SupportGroupsDocAccessFields>;
  read?: Maybe<SupportGroupsReadDocAccess>;
  update?: Maybe<SupportGroupsUpdateDocAccess>;
};

export type TopicsAccess = {
  __typename?: 'topicsAccess';
  create?: Maybe<TopicsCreateAccess>;
  delete?: Maybe<TopicsDeleteAccess>;
  fields?: Maybe<TopicsFields>;
  read?: Maybe<TopicsReadAccess>;
  update?: Maybe<TopicsUpdateAccess>;
};

export type TopicsDocAccess = {
  __typename?: 'topicsDocAccess';
  create?: Maybe<TopicsCreateDocAccess>;
  delete?: Maybe<TopicsDeleteDocAccess>;
  fields?: Maybe<TopicsDocAccessFields>;
  read?: Maybe<TopicsReadDocAccess>;
  update?: Maybe<TopicsUpdateDocAccess>;
};

export type UsersAccess = {
  __typename?: 'usersAccess';
  create?: Maybe<UsersCreateAccess>;
  delete?: Maybe<UsersDeleteAccess>;
  fields?: Maybe<UsersFields>;
  read?: Maybe<UsersReadAccess>;
  unlock?: Maybe<UsersUnlockAccess>;
  update?: Maybe<UsersUpdateAccess>;
};

export type UsersDocAccess = {
  __typename?: 'usersDocAccess';
  create?: Maybe<UsersCreateDocAccess>;
  delete?: Maybe<UsersDeleteDocAccess>;
  fields?: Maybe<UsersDocAccessFields>;
  read?: Maybe<UsersReadDocAccess>;
  unlock?: Maybe<UsersUnlockDocAccess>;
  update?: Maybe<UsersUpdateDocAccess>;
};

export type UsersJwt = {
  __typename?: 'usersJWT';
  collection: Scalars['String']['output'];
  email: Scalars['EmailAddress']['output'];
};

export type UsersLoginResult = {
  __typename?: 'usersLoginResult';
  exp?: Maybe<Scalars['Int']['output']>;
  token?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export type UsersMe = {
  __typename?: 'usersMe';
  collection?: Maybe<Scalars['String']['output']>;
  exp?: Maybe<Scalars['Int']['output']>;
  strategy?: Maybe<Scalars['String']['output']>;
  token?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export type UsersRefreshedUser = {
  __typename?: 'usersRefreshedUser';
  exp?: Maybe<Scalars['Int']['output']>;
  refreshedToken?: Maybe<Scalars['String']['output']>;
  strategy?: Maybe<Scalars['String']['output']>;
  user?: Maybe<UsersJwt>;
};

export type UsersResetPassword = {
  __typename?: 'usersResetPassword';
  token?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};
