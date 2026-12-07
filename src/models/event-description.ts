import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventDescription = {
  /** The most recent description of the event. */
  latestDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventDescriptionSchema: Schema<EventDescription> = s.object<EventDescription>(
  {
    latestDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
