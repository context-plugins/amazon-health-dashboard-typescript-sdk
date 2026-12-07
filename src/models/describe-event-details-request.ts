import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEventDetailsRequest = {
  /**
   * A list of event ARNs (unique identifiers). For example:
   * "arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456",
   * "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"
   */
  eventArns: string[];
  /**
   * The locale (language) to return information in. English (en) is the default and the only
   * supported value at this time.
   */
  locale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventDetailsRequestSchema: Schema<DescribeEventDetailsRequest> =
  s.object<DescribeEventDetailsRequest>(
    {
      eventArns: s.array(s.string()),
      locale: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
