import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecycleEvent = {
  /** The type of lifecycle event (for example, end-of-support, end-of-life). */
  lifecycleEventType?: string;
  /** The date of the lifecycle event. */
  date?: Date;
  /** The Amazon Web Services Regions affected by this lifecycle event. */
  regions?: string[];
  /** The potential impact risks associated with this lifecycle event. */
  impactRisks?: string[];
  /** A description of the lifecycle event. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleEventSchema: Schema<LifecycleEvent> = s.object<LifecycleEvent>(
  {
    lifecycleEventType: s.optional(s.string()),
    date: s.optional(s.dateTime()),
    regions: s.optional(s.array(s.string())),
    impactRisks: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
