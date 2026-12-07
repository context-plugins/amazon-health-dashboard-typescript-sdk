import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Persona = {
  Operations: "OPERATIONS",
  Security: "SECURITY",
  Billing: "BILLING",
} as const;
export type Persona = (typeof Persona)[keyof typeof Persona] | (string & {});

export const personaSchema: EnumSchema<Persona> = s.enumOf<Persona>(Persona);
