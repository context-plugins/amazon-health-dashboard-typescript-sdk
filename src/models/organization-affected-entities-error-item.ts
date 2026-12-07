import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationAffectedEntitiesErrorItem = {
  /** The 12-digit Amazon Web Services account numbers that contains the affected entities. */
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
   * A message that describes the error. Follow the error message and retry your request. For
   * example, the InvalidAccountInputError error message appears if you call the
   * DescribeAffectedEntitiesForOrganization operation and specify the AccountSpecific value for the
   * EventScopeCode parameter, but don't specify an Amazon Web Services account.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationAffectedEntitiesErrorItemSchema: Schema<OrganizationAffectedEntitiesErrorItem> =
  s.object<OrganizationAffectedEntitiesErrorItem>(
    {
      awsAccountId: s.optional(s.string()),
      eventArn: s.optional(s.string()),
      errorName: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
