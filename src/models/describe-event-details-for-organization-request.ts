import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventAccountFilterSchema, type EventAccountFilter } from "./event-account-filter.js";

export type DescribeEventDetailsForOrganizationRequest = {
  /** A set of JSON elements that includes the awsAccountId and the eventArn. */
  organizationEventDetailFilters: EventAccountFilter[];
  /**
   * The locale (language) to return information in. English (en) is the default and the only
   * supported value at this time.
   */
  locale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventDetailsForOrganizationRequestSchema: Schema<DescribeEventDetailsForOrganizationRequest> =
  s.object<DescribeEventDetailsForOrganizationRequest>(
    {
      organizationEventDetailFilters: s.array(s.lazy(() => eventAccountFilterSchema)),
      locale: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
