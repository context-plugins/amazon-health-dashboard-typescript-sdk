import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDescriptionSchema, type EventDescription } from "./event-description.js";
import { eventSchema, type Event } from "./event.js";

export type OrganizationEventDetails = {
  /** The 12-digit Amazon Web Services account numbers that contains the affected entities. */
  awsAccountId?: string;
  event?: Event;
  eventDescription?: EventDescription;
  /** Additional metadata about the event. */
  eventMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationEventDetailsSchema: Schema<OrganizationEventDetails> =
  s.object<OrganizationEventDetails>(
    {
      awsAccountId: s.optional(s.string()),
      event: s.optional(s.lazy(() => eventSchema)),
      eventDescription: s.optional(s.lazy(() => eventDescriptionSchema)),
      eventMetadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
