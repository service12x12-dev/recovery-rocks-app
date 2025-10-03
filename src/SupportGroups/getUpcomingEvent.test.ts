import {DayOfTheWeek} from '../util/DayOfTheWeek';
import getUpcomingEvent from './getUpcomingEvent';
import type {ScheduleRecord} from './ScheduleRecords';

describe('getUpcomingEvent', () => {
  it('returns upcoming event earlier the same day', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Sunday, start: {hour: 9, minute: 0}, duration: 60},
    ];
    // Sunday 15:00
    expect(getUpcomingEvent(0, 15, 0, records)).toEqual({
      day: DayOfTheWeek.Sunday,
      start: {hour: 9, minute: 0},
      kind: 'upcoming',
    });
  });

  it('returns upcoming event later the same day', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Sunday, start: {hour: 9, minute: 0}, duration: 60},
    ];
    // Sunday 08:00
    expect(getUpcomingEvent(0, 8, 0, records)).toEqual({
      day: DayOfTheWeek.Sunday,
      start: {hour: 9, minute: 0},
      kind: 'upcoming',
    });
  });

  it('returns ongoing event when inside duration', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Sunday, start: {hour: 9, minute: 0}, duration: 90},
    ];
    // Sunday 09:30
    expect(getUpcomingEvent(0, 9, 30, records)).toEqual({
      day: DayOfTheWeek.Sunday,
      start: {hour: 9, minute: 0},
      kind: 'ongoing',
    });
  });

  it('returns ongoing event when duration warps into next week', () => {
    // Event starts Saturday 23:30, lasts 90 minutes -> ends Sunday 01:00 (wraps over week boundary)
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Saturday, start: {hour: 23, minute: 30}, duration: 90},
    ];
    // Now: Saturday 23:50
    expect(getUpcomingEvent(6, 23, 50, records)).toEqual({
      day: DayOfTheWeek.Saturday,
      start: {hour: 23, minute: 30},
      kind: 'ongoing',
    });
    // Now: Sunday 00:30
    expect(getUpcomingEvent(0, 0, 30, records)).toEqual({
      day: DayOfTheWeek.Saturday,
      start: {hour: 23, minute: 30},
      kind: 'ongoing',
    });
  });

  it('returns the nearest upcoming event among multiple options', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Sunday, start: {hour: 20, minute: 0}, duration: 60},
      {day: DayOfTheWeek.Sunday, start: {hour: 9, minute: 0}, duration: 60},
    ];
    // Sunday 08:00
    expect(getUpcomingEvent(0, 8, 0, records)).toEqual({
      day: DayOfTheWeek.Sunday,
      start: {hour: 9, minute: 0}, // 09:00 is closer than 20:00
      kind: 'upcoming',
    });
  });

  it('returns undefined if no events exist', () => {
    expect(getUpcomingEvent(3, 15, 30, [])).toBeUndefined();
  });

  it('prefers ongoing event over upcoming event', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Sunday, start: {hour: 9, minute: 0}, duration: 60}, // ongoing
      {day: DayOfTheWeek.Sunday, start: {hour: 10, minute: 0}, duration: 30}, // upcoming
    ];
    // Sunday 09:15
    expect(getUpcomingEvent(0, 9, 15, records)).toEqual({
      day: DayOfTheWeek.Sunday,
      start: {hour: 9, minute: 0}, // Even though 10:00 is upcoming, the ongoing event has priority
      kind: 'ongoing',
    });
  });

  it('returns upcoming event on a future day if nothing left today', () => {
    const records: ScheduleRecord[] = [
      {day: DayOfTheWeek.Monday, start: {hour: 8, minute: 0}, duration: 30},
    ];
    // Sunday 23:30
    expect(getUpcomingEvent(0, 23, 30, records)).toEqual({
      day: DayOfTheWeek.Monday,
      start: {hour: 8, minute: 0},
      kind: 'upcoming',
    });
  });
});
