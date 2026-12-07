import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionabilitySchema, type Actionability } from "./actionability.js";
import { eventTypeCategorySchema, type EventTypeCategory } from "./event-type-category.js";
import { personaSchema, type Persona } from "./persona.js";

export type EventTypeFilter = {
  /** A list of event type codes. */
  eventTypeCodes?: string[];
  /** The Amazon Web Services services associated with the event. For example, EC2, RDS. */
  services?: string[];
  /**
   * A list of event type category codes. Possible values are issue, accountNotification, or
   * scheduledChange. Currently, the investigation value isn't supported at this time.
   */
  eventTypeCategories?: EventTypeCategory[];
  /**
   * A list of actionability values to filter event types. Possible values are ACTION_REQUIRED,
   * ACTION_MAY_BE_REQUIRED and INFORMATIONAL.
   */
  actionabilities?: Actionability[];
  /**
   * A list of persona classifications to filter event types. Possible values are OPERATIONS,
   * SECURITY, and BILLING.
   */
  personas?: Persona[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTypeFilterSchema: Schema<EventTypeFilter> = s.object<EventTypeFilter>(
  {
    eventTypeCodes: s.optional(s.array(s.string())),
    services: s.optional(s.array(s.string())),
    eventTypeCategories: s.optional(s.array(s.lazy(() => eventTypeCategorySchema))),
    actionabilities: s.optional(s.array(s.lazy(() => actionabilitySchema))),
    personas: s.optional(s.array(s.lazy(() => personaSchema))),
  },
  { additionalProperties: s.json() },
);
