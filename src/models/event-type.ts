import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionabilityVariantSfrskfSchema,
  type ActionabilityVariantSfrskf,
} from "./actionability-variant-sfrskf.js";
import { categorySchema, type Category } from "./category.js";
import { personaSchema, type Persona } from "./persona.js";

export type EventType = {
  /** The Amazon Web Services service that is affected by the event. For example, EC2, RDS. */
  service?: string;
  /**
   * The unique identifier for the event type. The format is AWS_SERVICE_DESCRIPTION ; for example,
   * AWS_EC2_SYSTEM_MAINTENANCE_EVENT.
   */
  code?: string;
  /**
   * A list of event type category codes. Possible values are issue, accountNotification, or
   * scheduledChange. Currently, the investigation value isn't supported at this time.
   */
  category?: Category;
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

export const eventTypeSchema: Schema<EventType> = s.object<EventType>(
  {
    service: s.optional(s.string()),
    code: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySchema)),
    actionability: s.optional(s.lazy(() => actionabilityVariantSfrskfSchema)),
    personas: s.optional(s.array(s.lazy(() => personaSchema))),
  },
  { additionalProperties: s.json() },
);
