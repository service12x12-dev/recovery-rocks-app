import dayjs from 'dayjs';
import {useMemo} from 'react';

import type {_Object} from '../Paramut';
import {useRoot} from '../Root';
import type {Millisecond} from '../Time';

export type ProgressVariables<Mut extends boolean = false> = _Object<
  {
    daysReached?: number;
    day: number;
    month: number;
    period: Millisecond;
  },
  Mut
>;

export default function useProgressVariables(): ProgressVariables {
  const {currentTime, profileStorage} = useRoot();

  const $target = currentTime.wrapped.startOf('day');

  const {start: startDate} = profileStorage.current ?? {};
  const $start = startDate
    ? dayjs(new Date(startDate.year, startDate.month, startDate.day)).startOf(
        'day',
      )
    : undefined;

  const daysReached = $start ? $target.diff($start, 'days', false) : undefined;
  const day = $target.date();
  const month = $target.month();
  const {period} = currentTime;

  return useMemo(
    () => ({
      daysReached,
      day,
      month,
      period,
    }),
    [daysReached, day, month, period],
  );
}
