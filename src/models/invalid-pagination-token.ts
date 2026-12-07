import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidPaginationToken = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPaginationTokenSchema: Schema<InvalidPaginationToken> = s.object<InvalidPaginationToken>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
