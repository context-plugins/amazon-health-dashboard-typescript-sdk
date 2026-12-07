import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceLifecycleFilterSchema, type ServiceLifecycleFilter } from "./service-lifecycle-filter.js";

export type DescribeServiceLifecycleRequest = {
  filter?: ServiceLifecycleFilter;
  /**
   * If the results of a search are large, only a portion of the results are returned, and a
   * nextToken pagination token is returned in the response. To retrieve the next batch of results,
   * reissue the search request and include the returned token. When all results have been returned,
   * the response does not contain a pagination token value.
   */
  nextToken?: string;
  /** The maximum number of items to return in one batch, between 1 and 20, inclusive. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceLifecycleRequestSchema: Schema<DescribeServiceLifecycleRequest> =
  s.object<DescribeServiceLifecycleRequest>(
    {
      filter: s.optional(s.lazy(() => serviceLifecycleFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
