import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountEntityAggregate = {
  /** The 12-digit Amazon Web Services account numbers that contains the affected entities. */
  accountId?: string;
  /** The number of entities that match the filter criteria for the specified events. */
  count?: number;
  /** The number of affected entities aggregated by the entity status codes. */
  statuses?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountEntityAggregateSchema: Schema<AccountEntityAggregate> = s.object<AccountEntityAggregate>(
  {
    accountId: s.optional(s.string()),
    count: s.optional(s.int()),
    statuses: s.optional(s.record(s.string(), s.int())),
  },
  { additionalProperties: s.json() },
);
