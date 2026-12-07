import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The actionability classification of the event. Possible values are ACTION_REQUIRED,
 * ACTION_MAY_BE_REQUIRED and INFORMATIONAL. Events with ACTION_REQUIRED actionability require
 * customer action to resolve or mitigate the event. Events with ACTION_MAY_BE_REQUIRED
 * actionability indicates that the current status is unknown or conditional and inspection is
 * needed to determine if action is required. Events with INFORMATIONAL actionability are provided
 * for awareness and do not require immediate action.
 */
export const ActionabilityVariantSfrskf = {
  ActionRequired: "ACTION_REQUIRED",
  ActionMayBeRequired: "ACTION_MAY_BE_REQUIRED",
  Informational: "INFORMATIONAL",
} as const;
export type ActionabilityVariantSfrskf =
  | (typeof ActionabilityVariantSfrskf)[keyof typeof ActionabilityVariantSfrskf]
  | (string & {});

export const actionabilityVariantSfrskfSchema: EnumSchema<ActionabilityVariantSfrskf> =
  s.enumOf<ActionabilityVariantSfrskf>(ActionabilityVariantSfrskf);
