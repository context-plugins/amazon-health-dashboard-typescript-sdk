import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The most recent status of the entity affected by the event. The possible values are IMPAIRED,
 * UNIMPAIRED, UNKNOWN, PENDING, and RESOLVED.
 */
export const StatusCode = {
  Impaired: "IMPAIRED",
  Unimpaired: "UNIMPAIRED",
  Unknown: "UNKNOWN",
  Pending: "PENDING",
  Resolved: "RESOLVED",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
