import dayjs from 'dayjs';
import sortedIndex from 'es-toolkit/compat/sortedIndex';

import type {Millisecond} from '../Time';
import createStart from './createStart';
import type {
  DayOfTheWeek,
  HourOfTheDay,
  MinuteOfTheHour,
  ScheduleIndex,
  Start,
} from './ScheduleIndex';

export type UpcomingEvent = {
  day: DayOfTheWeek;
  start: Start;
};

export default function getUpcomingEvent(
  now: Millisecond,
  index: ScheduleIndex,
): UpcomingEvent | undefined {
  const $now = dayjs(now);
  const day = $now.day();
  const hour = $now.hour() as HourOfTheDay;
  const minute = $now.minute() as MinuteOfTheHour;
  const current = createStart(hour, minute);
  for (let i = 0; i < 7; i++) {
    const j = ((day + i) % 7) as DayOfTheWeek;
    const map = index[j];
    if (!map) {
      continue;
    }
    const starts = [...map.keys()];
    const nearestStartIndex = sortedIndex(starts, current);
    if (nearestStartIndex < 0 || nearestStartIndex >= starts.length) {
      continue;
    }
    const prevStartIndex = nearestStartIndex - 1;
    if (prevStartIndex >= 0) {
      const prevStart = starts[prevStartIndex];
      const duration = map.get(prevStart);
      if (duration !== undefined) {
        const parsed = parseStart(prevStart);
        if (hour * 60 + minute <= parsed.hour * 60 + parsed.minute + duration) {
          return {day: j, start: prevStart};
        }
      }
    }
    const start = starts[nearestStartIndex];
    return {day: j, start};
  }
}

type StartHour<T> = T extends `${infer TT extends number}:${number}`
  ? TT
  : number;
type StartMinute<T> = T extends `${number}:${infer TT extends number}`
  ? TT
  : number;

function parseStart<T extends `${number}:${number}`>(
  time: T,
): {
  hour: StartHour<T>;
  minute: StartMinute<T>;
} {
  const [_hour, _minute] = time.split(':');
  return {
    hour: parseInt(_hour, 10) as StartHour<T>,
    minute: parseInt(_minute, 10) as StartMinute<T>,
  };
}
