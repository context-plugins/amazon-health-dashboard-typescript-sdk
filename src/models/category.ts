import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A list of event type category codes. Possible values are issue, accountNotification, or
 * scheduledChange. Currently, the investigation value isn't supported at this time.
 */
export const Category = {
  Issue: "issue",
  AccountNotification: "accountNotification",
  ScheduledChange: "scheduledChange",
  Investigation: "investigation",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
