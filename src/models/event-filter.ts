import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionabilitySchema, type Actionability } from "./actionability.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { eventStatusCodeSchema, type EventStatusCode } from "./event-status-code.js";
import { eventTypeCategorySchema, type EventTypeCategory } from "./event-type-category.js";
import { personaSchema, type Persona } from "./persona.js";

export type EventFilter = {
  /**
   * A list of actionability values to filter events. Use this to filter events based on whether
   * they require action (ACTION_REQUIRED), may require action (ACTION_MAY_BE_REQUIRED) or are
   * informational (INFORMATIONAL).
   */
  actionabilities?: Actionability[];
  /**
   * A list of event ARNs (unique identifiers). For example:
   * "arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456",
   * "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"
   */
  eventArns?: string[];
  /**
   * A list of unique identifiers for event types. For example,
   * "AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".
   */
  eventTypeCodes?: string[];
  /** The Amazon Web Services services associated with the event. For example, EC2, RDS. */
  services?: string[];
  /** A list of Amazon Web Services Regions. */
  regions?: string[];
  /** A list of Amazon Web Services Availability Zones. */
  availabilityZones?: string[];
  /** A list of dates and times that the event began. */
  startTimes?: DateTimeRange[];
  /** A list of dates and times that the event ended. */
  endTimes?: DateTimeRange[];
  /** A list of dates and times that the event was last updated. */
  lastUpdatedTimes?: DateTimeRange[];
  /** A list of entity ARNs (unique identifiers). */
  entityArns?: string[];
  /**
   * A list of entity identifiers, such as EC2 instance IDs (i-34ab692e) or EBS volumes
   * (vol-426ab23e).
   */
  entityValues?: string[];
  /**
   * A list of event type category codes. Possible values are issue, accountNotification, or
   * scheduledChange. Currently, the investigation value isn't supported at this time.
   */
  eventTypeCategories?: EventTypeCategory[];
  /**
   * A map of entity tags attached to the affected entity. Currently, the tags property isn't
   * supported.
   */
  tags?: string[];
  /** A list of event status codes. */
  eventStatusCodes?: EventStatusCode[];
  /**
   * A list of persona values to filter events. Use this to filter events based on their target
   * audience: OPERATIONS, SECURITY, or BILLING.
   */
  personas?: Persona[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventFilterSchema: Schema<EventFilter> = s.object<EventFilter>(
  {
    actionabilities: s.optional(s.array(s.lazy(() => actionabilitySchema))),
    eventArns: s.optional(s.array(s.string())),
    eventTypeCodes: s.optional(s.array(s.string())),
    services: s.optional(s.array(s.string())),
    regions: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    startTimes: s.optional(s.array(s.lazy(() => dateTimeRangeSchema))),
    endTimes: s.optional(s.array(s.lazy(() => dateTimeRangeSchema))),
    lastUpdatedTimes: s.optional(s.array(s.lazy(() => dateTimeRangeSchema))),
    entityArns: s.optional(s.array(s.string())),
    entityValues: s.optional(s.array(s.string())),
    eventTypeCategories: s.optional(s.array(s.lazy(() => eventTypeCategorySchema))),
    tags: s.optional(s.array(s.string())),
    eventStatusCodes: s.optional(s.array(s.lazy(() => eventStatusCodeSchema))),
    personas: s.optional(s.array(s.lazy(() => personaSchema))),
  },
  { additionalProperties: s.json() },
);
