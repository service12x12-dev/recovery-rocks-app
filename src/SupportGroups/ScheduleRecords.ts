export type ScheduleRecords = ScheduleRecord[];

export type ScheduleRecord = {
  day: number;
  start: {
    hour: number;
    minute: number;
  };
  duration: number;
};
