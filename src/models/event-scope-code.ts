import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This parameter specifies if the Health event is a public Amazon Web Services service event or an
 * account-specific event. If the eventScopeCode value is PUBLIC, then the affectedAccounts value is
 * always empty. If the eventScopeCode value is ACCOUNT_SPECIFIC, then the affectedAccounts value
 * lists the affected Amazon Web Services accounts in your organization. For example, if an event
 * affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts
 * that use that service, those account IDs appear in the response. If the eventScopeCode value is
 * NONE, then the eventAr
 */
export const EventScopeCode = {
  Public: "PUBLIC",
  AccountSpecific: "ACCOUNT_SPECIFIC",
  None: "NONE",
} as const;
export type EventScopeCode = (typeof EventScopeCode)[keyof typeof EventScopeCode] | (string & {});

export const eventScopeCodeSchema: EnumSchema<EventScopeCode> = s.enumOf<EventScopeCode>(EventScopeCode);
