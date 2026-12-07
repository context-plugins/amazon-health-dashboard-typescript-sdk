import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLifecycleFilter = {
  /** The Amazon Web Services service name to filter by. */
  service?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLifecycleFilterSchema: Schema<ServiceLifecycleFilter> = s.object<ServiceLifecycleFilter>(
  {
    service: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
