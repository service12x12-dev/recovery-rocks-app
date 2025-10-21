import type {Tagged} from '../Opaque';

export type Anniversary = {
  id: AnniversaryId;
  value: number;
  unit: TimeUnit;
  periodic: boolean;
};

declare const ANNIVERSARY_ID: unique symbol;
export type AnniversaryId = Tagged<string, typeof ANNIVERSARY_ID>;

export type TimeUnit = 'day' | 'month' | 'year';
