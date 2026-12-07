import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEntityAggregatesRequest = {
  /**
   * A list of event ARNs (unique identifiers). For example:
   * "arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456",
   * "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"
   */
  eventArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEntityAggregatesRequestSchema: Schema<DescribeEntityAggregatesRequest> =
  s.object<DescribeEntityAggregatesRequest>(
    {
      eventArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
