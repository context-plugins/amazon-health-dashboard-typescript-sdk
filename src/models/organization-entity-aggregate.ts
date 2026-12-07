import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountEntityAggregateSchema, type AccountEntityAggregate } from "./account-entity-aggregate.js";

export type OrganizationEntityAggregate = {
  /**
   * A list of event ARNs (unique identifiers). For example:
   * "arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456",
   * "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"
   */
  eventArn?: string;
  /**
   * The number of entities for the organization that match the filter criteria for the specified
   * events.
   */
  count?: number;
  /** The number of affected entities aggregated by the entitiy status codes. */
  statuses?: Record<string, number>;
  /**
   * A list of entity aggregates for each of the specified accounts in your organization that are
   * affected by a specific event. If there are no awsAccountIds provided in the request, this field
   * will be empty in the response.
   */
  accounts?: AccountEntityAggregate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationEntityAggregateSchema: Schema<OrganizationEntityAggregate> =
  s.object<OrganizationEntityAggregate>(
    {
      eventArn: s.optional(s.string()),
      count: s.optional(s.int()),
      statuses: s.optional(s.record(s.string(), s.int())),
      accounts: s.optional(s.array(s.lazy(() => accountEntityAggregateSchema))),
    },
    { additionalProperties: s.json() },
  );
