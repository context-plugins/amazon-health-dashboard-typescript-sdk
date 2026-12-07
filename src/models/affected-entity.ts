import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type AffectedEntity = {
  /**
   * The unique identifier for the entity. Format:
   * arn:aws:health:entity-region:aws-account:entity/entity-id . Example:
   * arn:aws:health:us-east-1:111222333444:entity/AVh5GGT7ul1arKr1sE1K
   */
  entityArn?: string;
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  eventArn?: string;
  /** The ID of the affected entity. */
  entityValue?: string;
  /** The URL of the affected entity. */
  entityUrl?: string;
  /** The 12-digit Amazon Web Services account number that contains the affected entity. */
  awsAccountId?: string;
  /** The most recent time that the entity was updated. */
  lastUpdatedTime?: Date;
  /**
   * The most recent status of the entity affected by the event. The possible values are IMPAIRED,
   * UNIMPAIRED, UNKNOWN, PENDING, and RESOLVED.
   */
  statusCode?: StatusCode;
  /**
   * A map of entity tags attached to the affected entity. Currently, the tags property isn't
   * supported.
   */
  tags?: Record<string, string>;
  /** Additional metadata about the affected entity. */
  entityMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const affectedEntitySchema: Schema<AffectedEntity> = s.object<AffectedEntity>(
  {
    entityArn: s.optional(s.string()),
    eventArn: s.optional(s.string()),
    entityValue: s.optional(s.string()),
    entityUrl: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.dateTime()),
    statusCode: s.optional(s.lazy(() => statusCodeSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    entityMetadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
