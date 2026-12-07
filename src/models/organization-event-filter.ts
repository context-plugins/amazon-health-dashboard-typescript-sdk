import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionabilitySchema, type Actionability } from "./actionability.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import { eventStatusCodeSchema, type EventStatusCode } from "./event-status-code.js";
import { eventTypeCategorySchema, type EventTypeCategory } from "./event-type-category.js";
import { personaSchema, type Persona } from "./persona.js";

export type OrganizationEventFilter = {
  /**
   * A list of actionability values to filter events. Use this to filter events based on whether
   * they require action (ACTION_REQUIRED), may require action (ACTION_MAY_BE_REQUIRED) or are
   * informational (INFORMATIONAL).
   */
  actionabilities?: Actionability[];
  /**
   * A list of unique identifiers for event types. For example,
   * "AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".
   */
  eventTypeCodes?: string[];
  /** A list of 12-digit Amazon Web Services account numbers that contains the affected entities. */
  awsAccountIds?: string[];
  /** The Amazon Web Services services associated with the event. For example, EC2, RDS. */
  services?: string[];
  /** A list of Amazon Web Services Regions. */
  regions?: string[];
  startTime?: DateTimeRange;
  endTime?: DateTimeRange;
  lastUpdatedTime?: DateTimeRange;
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

export const organizationEventFilterSchema: Schema<OrganizationEventFilter> =
  s.object<OrganizationEventFilter>(
    {
      actionabilities: s.optional(s.array(s.lazy(() => actionabilitySchema))),
      eventTypeCodes: s.optional(s.array(s.string())),
      awsAccountIds: s.optional(s.array(s.string())),
      services: s.optional(s.array(s.string())),
      regions: s.optional(s.array(s.string())),
      startTime: s.optional(s.lazy(() => dateTimeRangeSchema)),
      endTime: s.optional(s.lazy(() => dateTimeRangeSchema)),
      lastUpdatedTime: s.optional(s.lazy(() => dateTimeRangeSchema)),
      entityArns: s.optional(s.array(s.string())),
      entityValues: s.optional(s.array(s.string())),
      eventTypeCategories: s.optional(s.array(s.lazy(() => eventTypeCategorySchema))),
      eventStatusCodes: s.optional(s.array(s.lazy(() => eventStatusCodeSchema))),
      personas: s.optional(s.array(s.lazy(() => personaSchema))),
    },
    { additionalProperties: s.json() },
  );
