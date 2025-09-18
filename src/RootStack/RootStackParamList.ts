export type RootStackParamList = {
  PromptSetup: undefined;
  ShowProgress: {tab?: ProgressTab} | undefined;
  PromptSettings: undefined;
  ShowTopic: undefined;
  ShowMeetingCard: {id: `${number}`};
};

export enum ProgressTab {
  Accumulative = 'yMd',
  Months = 'M',
  Days = 'd',
}
