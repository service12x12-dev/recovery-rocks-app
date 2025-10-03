import type {Opaque} from '../Opaque';
import type {Range} from '../util/Range';

export type HourOfTheDay = Hour<Range<24>>;
export type MinuteOfTheHour = Minute<Range<60>>;

export type Millisecond = Opaque<number, MillisecondTag, TimeTag>;
export type Second = Opaque<number, SecondTag, TimeTag>;
export type Minute<T extends number = number> = Opaque<T, MinuteTag, TimeTag>;
export type Hour<T extends number = number> = Opaque<T, HourTag, TimeTag>;
export type Day = Opaque<number, DayTag, TimeTag>;

export type ISODateString = Opaque<string, ISODateStringTag>;

declare const TIME_TAG: unique symbol;
export type TimeTag = typeof TIME_TAG;

declare const MILLISECOND_TAG: unique symbol;
export type MillisecondTag = typeof MILLISECOND_TAG;

declare const SECOND_TAG: unique symbol;
export type SecondTag = typeof SECOND_TAG;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const MINUTE_TAG: unique symbol;
export type MinuteTag = typeof MINUTE_TAG;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const HOUR_TAG: unique symbol;
export type HourTag = typeof HOUR_TAG;

declare const DAY_TAG: unique symbol;
export type DayTag = typeof DAY_TAG;

declare const ISO_DATE_STRING: unique symbol;
export type ISODateStringTag = typeof ISO_DATE_STRING;
