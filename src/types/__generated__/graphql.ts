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
  payload_locked_documents?: Maybe<Payload_Locked_DocumentsAccess>;
  payload_preferences?: Maybe<Payload_PreferencesAccess>;
  quotes?: Maybe<QuotesAccess>;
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
  name?: Maybe<CitiesDocAccessFields_Name>;
  phoneNumber?: Maybe<CitiesDocAccessFields_PhoneNumber>;
  phoneNumberDescription?: Maybe<CitiesDocAccessFields_PhoneNumberDescription>;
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
  name?: Maybe<CitiesFields_Name>;
  phoneNumber?: Maybe<CitiesFields_PhoneNumber>;
  phoneNumberDescription?: Maybe<CitiesFields_PhoneNumberDescription>;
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
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  phoneNumberDescription: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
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
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
  updatedAt?: InputMaybe<City_UpdatedAt_Operator>;
};

export type City_Where_And = {
  AND?: InputMaybe<Array<InputMaybe<City_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<City_Where_Or>>>;
  createdAt?: InputMaybe<City_CreatedAt_Operator>;
  id?: InputMaybe<City_Id_Operator>;
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
  updatedAt?: InputMaybe<City_UpdatedAt_Operator>;
};

export type City_Where_Or = {
  AND?: InputMaybe<Array<InputMaybe<City_Where_And>>>;
  OR?: InputMaybe<Array<InputMaybe<City_Where_Or>>>;
  createdAt?: InputMaybe<City_CreatedAt_Operator>;
  id?: InputMaybe<City_Id_Operator>;
  name?: InputMaybe<City_Name_Operator>;
  phoneNumber?: InputMaybe<City_PhoneNumber_Operator>;
  phoneNumberDescription?: InputMaybe<City_PhoneNumberDescription_Operator>;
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

export type Mutation = {
  __typename?: 'Mutation';
  createCard?: Maybe<Card>;
  createCity?: Maybe<City>;
  createPayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  createPayloadPreference?: Maybe<PayloadPreference>;
  createQuote?: Maybe<Quote>;
  createTopic?: Maybe<Topic>;
  createUser?: Maybe<User>;
  deleteCard?: Maybe<Card>;
  deleteCity?: Maybe<City>;
  deletePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  deletePayloadPreference?: Maybe<PayloadPreference>;
  deleteQuote?: Maybe<Quote>;
  deleteTopic?: Maybe<Topic>;
  deleteUser?: Maybe<User>;
  duplicateCard?: Maybe<Card>;
  duplicateCity?: Maybe<City>;
  duplicatePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  duplicatePayloadPreference?: Maybe<PayloadPreference>;
  duplicateQuote?: Maybe<Quote>;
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
  updatePayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  updatePayloadPreference?: Maybe<PayloadPreference>;
  updateQuote?: Maybe<Quote>;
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
  Quotes = 'quotes',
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

export type PayloadLockedDocument_Document = Card | City | Quote | Topic | User;

export type PayloadLockedDocument_DocumentRelationshipInput = {
  relationTo?: InputMaybe<PayloadLockedDocument_DocumentRelationshipInputRelationTo>;
  value?: InputMaybe<Scalars['JSON']['input']>;
};

export enum PayloadLockedDocument_DocumentRelationshipInputRelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Quotes = 'quotes',
  Topics = 'topics',
  Users = 'users'
}

export enum PayloadLockedDocument_Document_RelationTo {
  Cards = 'cards',
  Cities = 'cities',
  Quotes = 'quotes',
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
  Quotes = 'quotes',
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
  PayloadLockedDocument?: Maybe<PayloadLockedDocument>;
  PayloadLockedDocuments?: Maybe<PayloadLockedDocuments>;
  PayloadPreference?: Maybe<PayloadPreference>;
  PayloadPreferences?: Maybe<PayloadPreferences>;
  Quote?: Maybe<Quote>;
  Quotes?: Maybe<Quotes>;
  Topic?: Maybe<Topic>;
  Topics?: Maybe<Topics>;
  User?: Maybe<User>;
  Users?: Maybe<Users>;
  countCards?: Maybe<CountCards>;
  countCities?: Maybe<CountCities>;
  countPayloadLockedDocuments?: Maybe<CountPayloadLockedDocuments>;
  countPayloadPreferences?: Maybe<CountPayloadPreferences>;
  countQuotes?: Maybe<CountQuotes>;
  countTopics?: Maybe<CountTopics>;
  countUsers?: Maybe<CountUsers>;
  docAccessCard?: Maybe<CardsDocAccess>;
  docAccessCardSet?: Maybe<CardSetDocAccess>;
  docAccessCity?: Maybe<CitiesDocAccess>;
  docAccessFallbackPublication?: Maybe<FallbackPublicationsDocAccess>;
  docAccessPayloadLockedDocument?: Maybe<Payload_Locked_DocumentsDocAccess>;
  docAccessPayloadPreference?: Maybe<Payload_PreferencesDocAccess>;
  docAccessQuote?: Maybe<QuotesDocAccess>;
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


export type QueryDocAccessPayloadLockedDocumentArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessPayloadPreferenceArgs = {
  id: Scalars['Int']['input'];
};


export type QueryDocAccessQuoteArgs = {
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
  name: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  phoneNumberDescription: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationCityUpdateInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  phoneNumberDescription?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['String']['input']>;
};

export type MutationFallbackPublicationInput = {
  createdAt?: InputMaybe<Scalars['String']['input']>;
  quote?: InputMaybe<Scalars['Int']['input']>;
  topic?: InputMaybe<Scalars['Int']['input']>;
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
