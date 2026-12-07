import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventAggregate = {
  /** The issue type for the associated count. */
  aggregateValue?: string;
  /** The number of events of the associated issue type. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventAggregateSchema: Schema<EventAggregate> = s.object<EventAggregate>(
  {
    aggregateValue: s.optional(s.string()),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
