import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleEventSchema, type LifecycleEvent } from "./lifecycle-event.js";

export type ServiceLifecycle = {
  /** The name of the Amazon Web Services service. */
  service?: string;
  /** The version of the service. */
  version?: string;
  /** A human-readable title for the lifecycle entry. */
  title?: string;
  /** The recommended version to upgrade to. */
  recommendedVersion?: string;
  /** The list of lifecycle events for this service version. */
  lifecycleEvents?: LifecycleEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLifecycleSchema: Schema<ServiceLifecycle> = s.object<ServiceLifecycle>(
  {
    service: s.optional(s.string()),
    version: s.optional(s.string()),
    title: s.optional(s.string()),
    recommendedVersion: s.optional(s.string()),
    lifecycleEvents: s.optional(s.array(s.lazy(() => lifecycleEventSchema))),
  },
  { additionalProperties: s.json() },
);
