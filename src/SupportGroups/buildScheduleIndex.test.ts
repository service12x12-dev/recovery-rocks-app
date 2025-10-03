// buildScheduleIndex.test.ts
import {DayOfTheWeek} from '../util/DayOfTheWeek';
import buildScheduleIndex from './buildScheduleIndex';
import type {Start} from './ScheduleIndex';
import type {ScheduleRecord} from './ScheduleRecords';

describe('buildScheduleIndex', () => {
  it('returns an empty object when no records are provided', () => {
    expect(buildScheduleIndex([])).toEqual({});
  });

  it('creates an index with a single record', () => {
    const records: ScheduleRecord[] = [
      {day: 1, start: {hour: 9, minute: 30}, duration: 45},
    ];
    const result = buildScheduleIndex(records);

    expect(result[DayOfTheWeek.Monday]).toBeInstanceOf(Map);
    expect(result[DayOfTheWeek.Monday]?.get('09:30' as Start)).toBe(45);
  });

  it('sorts map keys by start time', () => {
    const records: ScheduleRecord[] = [
      {day: 4, start: {hour: 12, minute: 0}, duration: 60},
      {day: 4, start: {hour: 9, minute: 0}, duration: 30},
      {day: 4, start: {hour: 18, minute: 0}, duration: 90},
    ];
    const result = buildScheduleIndex(records);

    const keys = [...(result[DayOfTheWeek.Thursday]?.keys() ?? [])];
    expect(keys).toEqual(['09:00', '12:00', '18:00']);
  });

  it('uses only the last record when there are duplicate start times', () => {
    const records: ScheduleRecord[] = [
      {day: 5, start: {hour: 14, minute: 0}, duration: 20},
      {day: 5, start: {hour: 14, minute: 0}, duration: 40},
      {day: 5, start: {hour: 14, minute: 0}, duration: 50},
    ];
    const result = buildScheduleIndex(records);

    expect(result[DayOfTheWeek.Friday]?.get('14:00' as Start)).toBe(50);
    expect(result[DayOfTheWeek.Friday]?.size).toBe(1);
  });

  it('handles multiple days correctly', () => {
    const records: ScheduleRecord[] = [
      {day: 0, start: {hour: 8, minute: 0}, duration: 30},
      {day: 6, start: {hour: 20, minute: 0}, duration: 60},
    ];
    const result = buildScheduleIndex(records);

    expect(result[DayOfTheWeek.Sunday]?.get('08:00' as Start)).toBe(30);
    expect(result[DayOfTheWeek.Saturday]?.get('20:00' as Start)).toBe(60);
  });

  it('formats hours and minutes with leading zeros', () => {
    const records: ScheduleRecord[] = [
      {day: 1, start: {hour: 5, minute: 7}, duration: 10},
    ];
    const result = buildScheduleIndex(records);

    expect(result[DayOfTheWeek.Monday]?.has('05:07' as Start)).toBe(true);
  });

  it('handles 20 records across multiple days', () => {
    const records: ScheduleRecord[] = Array.from({length: 20}, (_, i) => ({
      day: i % 7,
      start: {hour: i % 24, minute: (i * 5) % 60},
      duration: (i + 1) * 10,
    }));

    const index = buildScheduleIndex(records);
    expect(index).toMatchInlineSnapshot(`
{
  "0": Map {
    "00:00" => 10,
    "07:35" => 80,
    "14:10" => 150,
  },
  "1": Map {
    "01:05" => 20,
    "08:40" => 90,
    "15:15" => 160,
  },
  "2": Map {
    "02:10" => 30,
    "09:45" => 100,
    "16:20" => 170,
  },
  "3": Map {
    "03:15" => 40,
    "10:50" => 110,
    "17:25" => 180,
  },
  "4": Map {
    "04:20" => 50,
    "11:55" => 120,
    "18:30" => 190,
  },
  "5": Map {
    "05:25" => 60,
    "12:00" => 130,
    "19:35" => 200,
  },
  "6": Map {
    "06:30" => 70,
    "13:05" => 140,
  },
}
`);
  });

  it('handles 25 records with duplicate times (last wins)', () => {
    const records: ScheduleRecord[] = Array.from({length: 25}, (_, i) => ({
      day: 1, // all Monday
      start: {hour: i % 12, minute: (i * 7) % 60},
      duration: i * 3,
    }));

    // add duplicates that should overwrite
    records.push({...records[records.length - 1], duration: 111});
    records.push({...records[0], duration: 999});

    const index = buildScheduleIndex(records);
    expect(index).toMatchInlineSnapshot(`
{
  "1": Map {
    "00:00" => 999,
    "00:24" => 36,
    "00:48" => 111,
    "01:07" => 3,
    "01:31" => 39,
    "02:14" => 6,
    "02:38" => 42,
    "03:21" => 9,
    "03:45" => 45,
    "04:28" => 12,
    "04:52" => 48,
    "05:35" => 15,
    "05:59" => 51,
    "06:06" => 54,
    "06:42" => 18,
    "07:13" => 57,
    "07:49" => 21,
    "08:20" => 60,
    "08:56" => 24,
    "09:03" => 27,
    "09:27" => 63,
    "10:10" => 30,
    "10:34" => 66,
    "11:17" => 33,
    "11:41" => 69,
  },
}
`);
  });

  it('handles multiple days with overlapping times', () => {
    const records: ScheduleRecord[] = [];

    for (let day = 0; day < 7; day++) {
      for (let hour = 8; hour < 12; hour++) {
        records.push({day, start: {hour, minute: 30}, duration: 120});
      }
    }

    const index = buildScheduleIndex(records);
    expect(index).toMatchInlineSnapshot(`
{
  "0": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "1": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "2": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "3": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "4": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "5": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
  "6": Map {
    "08:30" => 120,
    "09:30" => 120,
    "10:30" => 120,
    "11:30" => 120,
  },
}
`);
  });

  it('handles random-like distribution of 20 records', () => {
    const records: ScheduleRecord[] = [
      {day: 0, start: {hour: 22, minute: 59}, duration: 15},
      {day: 3, start: {hour: 7, minute: 45}, duration: 20},
      {day: 6, start: {hour: 12, minute: 30}, duration: 10},
      {day: 2, start: {hour: 13, minute: 15}, duration: 40},
      {day: 5, start: {hour: 9, minute: 0}, duration: 35},
      {day: 1, start: {hour: 14, minute: 50}, duration: 50},
      {day: 4, start: {hour: 19, minute: 10}, duration: 25},
      {day: 0, start: {hour: 8, minute: 0}, duration: 60},
      {day: 3, start: {hour: 23, minute: 59}, duration: 5},
      {day: 6, start: {hour: 0, minute: 1}, duration: 90},
      {day: 2, start: {hour: 16, minute: 20}, duration: 30},
      {day: 5, start: {hour: 11, minute: 45}, duration: 55},
      {day: 1, start: {hour: 6, minute: 5}, duration: 70},
      {day: 4, start: {hour: 15, minute: 25}, duration: 45},
      {day: 0, start: {hour: 18, minute: 40}, duration: 20},
      {day: 3, start: {hour: 10, minute: 10}, duration: 80},
      {day: 6, start: {hour: 5, minute: 30}, duration: 15},
      {day: 2, start: {hour: 20, minute: 0}, duration: 100},
      {day: 5, start: {hour: 21, minute: 15}, duration: 120},
      {day: 1, start: {hour: 3, minute: 30}, duration: 200},
    ];

    const index = buildScheduleIndex(records);
    expect(index).toMatchInlineSnapshot(`
{
  "0": Map {
    "08:00" => 60,
    "18:40" => 20,
    "22:59" => 15,
  },
  "1": Map {
    "03:30" => 200,
    "06:05" => 70,
    "14:50" => 50,
  },
  "2": Map {
    "13:15" => 40,
    "16:20" => 30,
    "20:00" => 100,
  },
  "3": Map {
    "07:45" => 20,
    "10:10" => 80,
    "23:59" => 5,
  },
  "4": Map {
    "15:25" => 45,
    "19:10" => 25,
  },
  "5": Map {
    "09:00" => 35,
    "11:45" => 55,
    "21:15" => 120,
  },
  "6": Map {
    "00:01" => 90,
    "05:30" => 15,
    "12:30" => 10,
  },
}
`);
  });
});
