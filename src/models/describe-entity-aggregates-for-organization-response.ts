import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationEntityAggregateSchema,
  type OrganizationEntityAggregate,
} from "./organization-entity-aggregate.js";

export type DescribeEntityAggregatesForOrganizationResponse = {
  /**
   * The list of entity aggregates for each of the specified accounts that are affected by each of
   * the specified events.
   */
  organizationEntityAggregates?: OrganizationEntityAggregate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEntityAggregatesForOrganizationResponseSchema: Schema<DescribeEntityAggregatesForOrganizationResponse> =
  s.object<DescribeEntityAggregatesForOrganizationResponse>(
    {
      organizationEntityAggregates: s.optional(s.array(s.lazy(() => organizationEntityAggregateSchema))),
    },
    { additionalProperties: s.json() },
  );
