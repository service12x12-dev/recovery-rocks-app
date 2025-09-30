import type {Hour, Minute} from '../Time';
import type {Integer, Unsigned} from '../units/Scalar';
import type {Range} from '../util/Range';

export type ScheduleIndex = {
  [P in DayOfTheWeek]?: DurationByStart;
};

export type DurationByStart = Map<Start, Duration>;

export type Start = `${HourOfTheDay}:${MinuteOfTheHour}`;

export enum DayOfTheWeek {
  Sunday = 0,
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
}

export type HourOfTheDay = Hour<Range<24>>;
export type MinuteOfTheHour = Minute<Range<60>>;
export type Duration = Minute & Unsigned & Integer;
