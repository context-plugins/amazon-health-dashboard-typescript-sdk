import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type DescribeEventAggregatesRequest = {
  filter?: EventFilter;
  /** The only currently supported value is eventTypeCategory. @default "eventTypeCategory" */
  aggregateField?: "eventTypeCategory";
  /** The maximum number of items to return in one batch, between 10 and 100, inclusive. */
  maxResults?: number;
  /**
   * If the results of a search are large, only a portion of the results are returned, and a
   * nextToken pagination token is returned in the response. To retrieve the next batch of results,
   * reissue the search request and include the returned token. When all results have been returned,
   * the response does not contain a pagination token value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventAggregatesRequestSchema: Schema<DescribeEventAggregatesRequest> =
  s.object<DescribeEventAggregatesRequest>(
    {
      filter: s.optional(s.lazy(() => eventFilterSchema)),
      aggregateField: s.defaulted(s.literal("eventTypeCategory"), "eventTypeCategory"),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
