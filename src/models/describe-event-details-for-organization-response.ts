import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationEventDetailsErrorItemSchema,
  type OrganizationEventDetailsErrorItem,
} from "./organization-event-details-error-item.js";
import {
  organizationEventDetailsSchema,
  type OrganizationEventDetails,
} from "./organization-event-details.js";

export type DescribeEventDetailsForOrganizationResponse = {
  /** Information about the events that could be retrieved. */
  successfulSet?: OrganizationEventDetails[];
  /** Error messages for any events that could not be retrieved. */
  failedSet?: OrganizationEventDetailsErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventDetailsForOrganizationResponseSchema: Schema<DescribeEventDetailsForOrganizationResponse> =
  s.object<DescribeEventDetailsForOrganizationResponse>(
    {
      successfulSet: s.optional(s.array(s.lazy(() => organizationEventDetailsSchema))),
      failedSet: s.optional(s.array(s.lazy(() => organizationEventDetailsErrorItemSchema))),
    },
    { additionalProperties: s.json() },
  );
