import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityAccountFilterSchema, type EntityAccountFilter } from "./entity-account-filter.js";
import { eventAccountFilterSchema, type EventAccountFilter } from "./event-account-filter.js";

export type DescribeAffectedEntitiesForOrganizationRequest = {
  /** A JSON set of elements including the awsAccountId and the eventArn. */
  organizationEntityFilters?: EventAccountFilter[];
  /**
   * The locale (language) to return information in. English (en) is the default and the only
   * supported value at this time.
   */
  locale?: string;
  /**
   * If the results of a search are large, only a portion of the results are returned, and a
   * nextToken pagination token is returned in the response. To retrieve the next batch of results,
   * reissue the search request and include the returned token. When all results have been returned,
   * the response does not contain a pagination token value.
   */
  nextToken?: string;
  /** The maximum number of items to return in one batch, between 1 and 100, inclusive. */
  maxResults?: number;
  /** A JSON set of elements including the awsAccountId, eventArn and a set of statusCodes. */
  organizationEntityAccountFilters?: EntityAccountFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAffectedEntitiesForOrganizationRequestSchema: Schema<DescribeAffectedEntitiesForOrganizationRequest> =
  s.object<DescribeAffectedEntitiesForOrganizationRequest>(
    {
      organizationEntityFilters: s.optional(s.array(s.lazy(() => eventAccountFilterSchema))),
      locale: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      organizationEntityAccountFilters: s.optional(s.array(s.lazy(() => entityAccountFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
