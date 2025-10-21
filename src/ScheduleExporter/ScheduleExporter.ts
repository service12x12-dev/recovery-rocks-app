import type {_Object} from '../Paramut';
import type {Millisecond} from '../Time';

export interface ScheduleExporter {
  export(params: ScheduleExporterExportParams): Promise<void>;
}

export type ScheduleExporterExportParams = {
  now: Millisecond;
  schedule: ScheduleRecords;
  timezone: string;
  address: string;
  supportGroupUrl: string;
  supportGroupName: string;
  supportGroupId: number;
  notifyBeforeInSeconds: number;
  /**
   * @example "Twelve X Twelve Press"
   */
  projectName: string;
  /**
   * @example "12x12.press"
   */
  domain: string;
  /**
   * @example "RU"
   */
  language: string;
};

export type ScheduleRecords<Mut extends boolean = false> = Mut extends false
  ? readonly [ScheduleRecord, ...ScheduleRecord[]]
  : [ScheduleRecord, ...ScheduleRecord[]];

export type ScheduleRecord<Mut extends boolean = false> = _Object<
  {
    id: number;
    /**
     * @example 0
     */
    sequence: number;
    /**
     * @example "2025-10-03T22:06:33.915Z"
     */
    updatedAt: string;
    /**
     * @example 6 // Saturday
     */
    day: number;
    start: _Object<
      {
        hour: number;
        minute: number;
      },
      Mut
    >;
    duration: number;
  },
  Mut
>;
