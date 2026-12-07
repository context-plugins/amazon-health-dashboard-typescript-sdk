import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTypeSchema, type EventType } from "./event-type.js";

export type DescribeEventTypesResponse = {
  /**
   * A list of event types that match the filter criteria. Event types have a category (issue,
   * accountNotification, or scheduledChange), a service (for example, EC2, RDS, DATAPIPELINE,
   * BILLING), and a code (in the format AWS_SERVICE_DESCRIPTION ; for example,
   * AWS_EC2_SYSTEM_MAINTENANCE_EVENT).
   */
  eventTypes?: EventType[];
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

export const describeEventTypesResponseSchema: Schema<DescribeEventTypesResponse> =
  s.object<DescribeEventTypesResponse>(
    {
      eventTypes: s.optional(s.array(s.lazy(() => eventTypeSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
