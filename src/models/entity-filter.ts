import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { statusCodeVariantJdpasoSchema, type StatusCodeVariantJdpaso } from "./status-code-variant-jdpaso.js";

export type EntityFilter = {
  /**
   * A list of event ARNs (unique identifiers). For example:
   * "arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456",
   * "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"
   */
  eventArns: string[];
  /** A list of entity ARNs (unique identifiers). */
  entityArns?: string[];
  /** A list of IDs for affected entities. */
  entityValues?: string[];
  /** A list of the most recent dates and times that the entity was updated. */
  lastUpdatedTimes?: DateTimeRange[];
  /**
   * A map of entity tags attached to the affected entity. Currently, the tags property isn't
   * supported.
   */
  tags?: string[];
  /** A list of entity status codes (IMPAIRED, UNIMPAIRED, or UNKNOWN). */
  statusCodes?: StatusCodeVariantJdpaso[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityFilterSchema: Schema<EntityFilter> = s.object<EntityFilter>(
  {
    eventArns: s.array(s.string()),
    entityArns: s.optional(s.array(s.string())),
    entityValues: s.optional(s.array(s.string())),
    lastUpdatedTimes: s.optional(s.array(s.lazy(() => dateTimeRangeSchema))),
    tags: s.optional(s.array(s.string())),
    statusCodes: s.optional(s.array(s.lazy(() => statusCodeVariantJdpasoSchema))),
  },
  { additionalProperties: s.json() },
);
