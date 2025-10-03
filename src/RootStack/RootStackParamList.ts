import type {Day} from '../Time';

export type RootStackParamList = {
  PromptSetup: undefined;
  ShowProgress: {tab?: ProgressTab} | undefined;
  PromptSettings: undefined;
  ShowTopic: {shift?: `${Day}`} | undefined;
  ShowMeetingCard: {id?: `${number}`} | undefined;
  ListCities: {name?: string} | undefined;
  ListGroups: {cityId?: `${number}`} | undefined;
  ShowGroup: {id?: `${number}`} | undefined;
};

export enum ProgressTab {
  Accumulative = 'yMd',
  Months = 'M',
  Days = 'd',
}
