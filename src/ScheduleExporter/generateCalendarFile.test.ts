import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

import type {Millisecond} from '../Time';
import {DayOfTheWeek} from '../util/DayOfTheWeek';
import generateCalendarFile from './generateCalendarFile';
import type {ScheduleRecord} from './ScheduleExporter';

dayjs.extend(utc);
dayjs.extend(timezone);

describe('generateCalendarFile', () => {
  it('generates ICS for two events', () => {
    const records = [
      {
        id: 0,
        updatedAt: '2025-10-03T22:06:33.915Z',
        sequence: 0,
        day: DayOfTheWeek.Saturday,
        start: {hour: 20, minute: 0},
        duration: 60,
      },
      {
        id: 1,
        updatedAt: '2025-10-03T22:06:33.915Z',
        sequence: 0,
        day: DayOfTheWeek.Saturday,
        start: {hour: 9, minute: 0},
        duration: 60,
      },
    ] as const satisfies ScheduleRecord[];
    // Saturday 03:51 in Moscow
    expect(
      generateCalendarFile({
        now: new Date('2025-10-04T00:51:12.794Z').valueOf() as Millisecond,
        timezone: 'Europe/Moscow',
        schedule: records,
        address: 'Красная Площадь, Москва, Россия',
        supportGroupUrl: 'https://app.12x12.press/group/7',
        supportGroupName: 'Помощь рядом',
        supportGroupId: 7,
        notifyBeforeInSeconds: 60 * 60, // an hour
        domain: 'app.12x12.press',
        projectName: 'Recovery Rocks',
        language: 'RU',
      }),
    ).toMatchInlineSnapshot(`
"BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Recovery Rocks//app.12x12.press//RU
URL:https://app.12x12.press/group/7
BEGIN:VEVENT
UID:supportGroupMeeting_0@app.12x12.press
SEQUENCE:0
DTSTAMP:20251003T220633Z
DTSTART;TZID=Europe/Moscow:20251004T200000
DTEND;TZID=Europe/Moscow:20251004T210000
RRULE:FREQ=WEEKLY;BYDAY=SA
SUMMARY:Помощь рядом
LOCATION:Красная Площадь\\, Москва\\, Россия
BEGIN:VALARM
ACTION:DISPLAY
TRIGGER:-PT1H
DESCRIPTION:Группа "Помощь рядом" скоро начнёт
  собрание
END:VALARM
X-MICROSOFT-CDO-BUSYSTATUS:BUSY
CLASS:CONFIDENTIAL
END:VEVENT
BEGIN:VEVENT
UID:supportGroupMeeting_1@app.12x12.press
SEQUENCE:0
DTSTAMP:20251003T220633Z
DTSTART;TZID=Europe/Moscow:20251004T090000
DTEND;TZID=Europe/Moscow:20251004T100000
RRULE:FREQ=WEEKLY;BYDAY=SA
SUMMARY:Помощь рядом
LOCATION:Красная Площадь\\, Москва\\, Россия
BEGIN:VALARM
ACTION:DISPLAY
TRIGGER:-PT1H
DESCRIPTION:Группа "Помощь рядом" скоро начнёт
  собрание
END:VALARM
X-MICROSOFT-CDO-BUSYSTATUS:BUSY
CLASS:CONFIDENTIAL
END:VEVENT
X-WR-CALNAME:Помощь рядом
X-WR-RELCALID:supportGroup_7
END:VCALENDAR"
`);
  });
});
