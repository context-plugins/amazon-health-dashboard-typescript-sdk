import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionabilityVariantSfrskfSchema,
  type ActionabilityVariantSfrskf,
} from "./actionability-variant-sfrskf.js";
import { eventScopeCodeSchema, type EventScopeCode } from "./event-scope-code.js";
import {
  eventTypeCategoryVariantEipahsSchema,
  type EventTypeCategoryVariantEipahs,
} from "./event-type-category-variant-eipahs.js";
import { personaSchema, type Persona } from "./persona.js";
import { statusCodeOpenSchema, type StatusCodeOpen } from "./status-code-open.js";

export type Event = {
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  arn?: string;
  /** The Amazon Web Services service that is affected by the event. For example, EC2, RDS. */
  service?: string;
  /**
   * The unique identifier for the event type. The format is AWS_SERVICE_DESCRIPTION ; for example,
   * AWS_EC2_SYSTEM_MAINTENANCE_EVENT.
   */
  eventTypeCode?: string;
  /**
   * A list of event type category codes. Possible values are issue, accountNotification, or
   * scheduledChange. Currently, the investigation value isn't supported at this time.
   */
  eventTypeCategory?: EventTypeCategoryVariantEipahs;
  /** The Amazon Web Services Region name of the event. */
  region?: string;
  /** The Amazon Web Services Availability Zone of the event. For example, us-east-1a. */
  availabilityZone?: string;
  /** The date and time that the event began. */
  startTime?: Date;
  /** The date and time that the event ended. */
  endTime?: Date;
  /** The most recent date and time that the event was updated. */
  lastUpdatedTime?: Date;
  /** The most recent status of the event. Possible values are open, closed, and upcoming. */
  statusCode?: StatusCodeOpen;
  /**
   * This parameter specifies if the Health event is a public Amazon Web Services service event or
   * an account-specific event. If the eventScopeCode value is PUBLIC, then the affectedAccounts
   * value is always empty. If the eventScopeCode value is ACCOUNT_SPECIFIC, then the
   * affectedAccounts value lists the affected Amazon Web Services accounts in your organization.
   * For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have
   * Amazon Web Services accounts that use that service, those account IDs appear in the response.
   * If the eventScopeCode value is NONE, then the eventAr
   */
  eventScopeCode?: EventScopeCode;
  /**
   * The actionability classification of the event. Possible values are ACTION_REQUIRED,
   * ACTION_MAY_BE_REQUIRED and INFORMATIONAL. Events with ACTION_REQUIRED actionability require
   * customer action to resolve or mitigate the event. Events with ACTION_MAY_BE_REQUIRED
   * actionability indicates that the current status is unknown or conditional and inspection is
   * needed to determine if action is required. Events with INFORMATIONAL actionability are provided
   * for awareness and do not require immediate action.
   */
  actionability?: ActionabilityVariantSfrskf;
  /**
   * A list of persona classifications that indicate the target audience for the event. Possible
   * values are OPERATIONS, SECURITY, and BILLING. Events can be associated with multiple personas
   * to indicate relevance to different teams or roles within an organization.
   */
  personas?: Persona[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    arn: s.optional(s.string()),
    service: s.optional(s.string()),
    eventTypeCode: s.optional(s.string()),
    eventTypeCategory: s.optional(s.lazy(() => eventTypeCategoryVariantEipahsSchema)),
    region: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    statusCode: s.optional(s.lazy(() => statusCodeOpenSchema)),
    eventScopeCode: s.optional(s.lazy(() => eventScopeCodeSchema)),
    actionability: s.optional(s.lazy(() => actionabilityVariantSfrskfSchema)),
    personas: s.optional(s.array(s.lazy(() => personaSchema))),
  },
  { additionalProperties: s.json() },
);
