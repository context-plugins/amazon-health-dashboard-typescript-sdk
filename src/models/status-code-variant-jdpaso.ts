import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusCodeVariantJdpaso = {
  Impaired: "IMPAIRED",
  Unimpaired: "UNIMPAIRED",
  Unknown: "UNKNOWN",
  Pending: "PENDING",
  Resolved: "RESOLVED",
} as const;
export type StatusCodeVariantJdpaso =
  | (typeof StatusCodeVariantJdpaso)[keyof typeof StatusCodeVariantJdpaso]
  | (string & {});

export const statusCodeVariantJdpasoSchema: EnumSchema<StatusCodeVariantJdpaso> =
  s.enumOf<StatusCodeVariantJdpaso>(StatusCodeVariantJdpaso);
