import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntityAggregate = {
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  eventArn?: string;
  /** The number of entities that match the criteria for the specified events. */
  count?: number;
  /** The number of affected entities aggregated by the entity status codes. */
  statuses?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityAggregateSchema: Schema<EntityAggregate> = s.object<EntityAggregate>(
  {
    eventArn: s.optional(s.string()),
    count: s.optional(s.int()),
    statuses: s.optional(s.record(s.string(), s.int())),
  },
  { additionalProperties: s.json() },
);
