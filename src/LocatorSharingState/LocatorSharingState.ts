export interface LocatorSharingState {
  readonly canShare: boolean | undefined;

  share(_: string, options?: ShareOptions): Promise<void>;
}

export type ShareOptions = {
  title?: string;
};
