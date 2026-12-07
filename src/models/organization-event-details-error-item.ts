import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationEventDetailsErrorItem = {
  /**
   * Error information returned when a DescribeEventDetailsForOrganization operation can't find a
   * specified event.
   */
  awsAccountId?: string;
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  eventArn?: string;
  /** The name of the error. */
  errorName?: string;
  /**
   * A message that describes the error. If you call the DescribeEventDetailsForOrganization
   * operation and receive one of the following errors, follow the recommendations in the message:
   * We couldn't find a public event that matches your request. To find an event that is account
   * specific, you must enter an Amazon Web Services account ID in the request. We couldn't find an
   * account specific event for the specified Amazon Web Services account. To find an event that is
   * public, you must enter a null value for the Amazon Web Services account ID in the request. Your
   * Amazon Web Services account doesn't incl
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationEventDetailsErrorItemSchema: Schema<OrganizationEventDetailsErrorItem> =
  s.object<OrganizationEventDetailsErrorItem>(
    {
      awsAccountId: s.optional(s.string()),
      eventArn: s.optional(s.string()),
      errorName: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
