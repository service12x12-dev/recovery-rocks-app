import type {HourOfTheDay, Minute, MinuteOfTheHour} from '../Time';
import type {Integer, Unsigned} from '../units/Scalar';
import type {DayOfTheWeek} from '../util/DayOfTheWeek';

export type ScheduleIndex = {
  [P in DayOfTheWeek]?: DurationByStart;
};

export type DurationByStart = Map<Start, Duration>;

export type Start = `${HourOfTheDay}:${MinuteOfTheHour}`;

export type Duration = Minute & Unsigned & Integer;
