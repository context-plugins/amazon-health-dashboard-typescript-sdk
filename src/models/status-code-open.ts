import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The most recent status of the event. Possible values are open, closed, and upcoming. */
export const StatusCodeOpen = {
  Open: "open",
  Closed: "closed",
  Upcoming: "upcoming",
} as const;
export type StatusCodeOpen = (typeof StatusCodeOpen)[keyof typeof StatusCodeOpen] | (string & {});

export const statusCodeOpenSchema: EnumSchema<StatusCodeOpen> = s.enumOf<StatusCodeOpen>(StatusCodeOpen);
