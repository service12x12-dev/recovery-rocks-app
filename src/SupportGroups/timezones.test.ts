import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);

describe('dayjs.tz', () => {
  it('contains correct timezone offset', () => {
    const now = dayjs.tz('2025-11-18T11:55:20', 'Asia/Novosibirsk');
    const there = dayjs.tz('2025-11-18T11:55:20', 'Europe/Moscow');
    expect(now.format()).toEqual('2025-11-18T11:55:20+07:00');
    expect(there.format()).toEqual('2025-11-18T11:55:20+03:00');
  });

  it('changes timezone explicitly', () => {
    const now = dayjs.tz('2025-10-02T18:38:51', 'Asia/Novosibirsk');
    const there = now.tz('Europe/Moscow');
    expect(there.hour()).toEqual(14);
  });

  it('changes timezone implicitly', () => {
    const now = dayjs('2025-10-02T18:38:51Z');
    const there = now.tz('Europe/Moscow');
    expect(there.hour()).toEqual(21);
  });
});
