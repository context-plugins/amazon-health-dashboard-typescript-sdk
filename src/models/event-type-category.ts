import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventTypeCategory = {
  Issue: "issue",
  AccountNotification: "accountNotification",
  ScheduledChange: "scheduledChange",
  Investigation: "investigation",
} as const;
export type EventTypeCategory = (typeof EventTypeCategory)[keyof typeof EventTypeCategory] | (string & {});

export const eventTypeCategorySchema: EnumSchema<EventTypeCategory> =
  s.enumOf<EventTypeCategory>(EventTypeCategory);
