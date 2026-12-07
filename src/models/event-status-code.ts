import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventStatusCode = {
  Open: "open",
  Closed: "closed",
  Upcoming: "upcoming",
} as const;
export type EventStatusCode = (typeof EventStatusCode)[keyof typeof EventStatusCode] | (string & {});

export const eventStatusCodeSchema: EnumSchema<EventStatusCode> = s.enumOf<EventStatusCode>(EventStatusCode);
