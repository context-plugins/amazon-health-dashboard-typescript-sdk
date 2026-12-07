import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventDetailsErrorItem = {
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  eventArn?: string;
  /** The name of the error. */
  errorName?: string;
  /** A message that describes the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventDetailsErrorItemSchema: Schema<EventDetailsErrorItem> = s.object<EventDetailsErrorItem>(
  {
    eventArn: s.optional(s.string()),
    errorName: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
