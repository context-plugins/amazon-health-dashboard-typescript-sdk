import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDetailsErrorItemSchema, type EventDetailsErrorItem } from "./event-details-error-item.js";
import { eventDetailsSchema, type EventDetails } from "./event-details.js";

export type DescribeEventDetailsResponse = {
  /** Information about the events that could be retrieved. */
  successfulSet?: EventDetails[];
  /** Error messages for any events that could not be retrieved. */
  failedSet?: EventDetailsErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventDetailsResponseSchema: Schema<DescribeEventDetailsResponse> =
  s.object<DescribeEventDetailsResponse>(
    {
      successfulSet: s.optional(s.array(s.lazy(() => eventDetailsSchema))),
      failedSet: s.optional(s.array(s.lazy(() => eventDetailsErrorItemSchema))),
    },
    { additionalProperties: s.json() },
  );
