import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityAggregateSchema, type EntityAggregate } from "./entity-aggregate.js";

export type DescribeEntityAggregatesResponse = {
  /** The number of entities that are affected by each of the specified events. */
  entityAggregates?: EntityAggregate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEntityAggregatesResponseSchema: Schema<DescribeEntityAggregatesResponse> =
  s.object<DescribeEntityAggregatesResponse>(
    {
      entityAggregates: s.optional(s.array(s.lazy(() => entityAggregateSchema))),
    },
    { additionalProperties: s.json() },
  );
