import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationEventFilterSchema, type OrganizationEventFilter } from "./organization-event-filter.js";

export type DescribeEventsForOrganizationRequest = {
  filter?: OrganizationEventFilter;
  /**
   * If the results of a search are large, only a portion of the results are returned, and a
   * nextToken pagination token is returned in the response. To retrieve the next batch of results,
   * reissue the search request and include the returned token. When all results have been returned,
   * the response does not contain a pagination token value.
   */
  nextToken?: string;
  /** The maximum number of items to return in one batch, between 1 and 100, inclusive. */
  maxResults?: number;
  /**
   * The locale (language) to return information in. English (en) is the default and the only
   * supported value at this time.
   */
  locale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsForOrganizationRequestSchema: Schema<DescribeEventsForOrganizationRequest> =
  s.object<DescribeEventsForOrganizationRequest>(
    {
      filter: s.optional(s.lazy(() => organizationEventFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      locale: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
