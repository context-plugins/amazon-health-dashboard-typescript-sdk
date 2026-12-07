import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DateTimeRange = {
  /** The starting date and time of a time range. */
  from?: Date;
  /** The ending date and time of a time range. */
  to?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeRangeSchema: Schema<DateTimeRange> = s.object<DateTimeRange>(
  {
    from: s.optional(s.dateTime()),
    to: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
