import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceLifecycleSchema, type ServiceLifecycle } from "./service-lifecycle.js";

export type DescribeServiceLifecycleResponse = {
  /** The list of service lifecycle entries matching the filter criteria. */
  serviceLifecycles?: ServiceLifecycle[];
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

export const describeServiceLifecycleResponseSchema: Schema<DescribeServiceLifecycleResponse> =
  s.object<DescribeServiceLifecycleResponse>(
    {
      serviceLifecycles: s.optional(s.array(s.lazy(() => serviceLifecycleSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
