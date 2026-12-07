import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeVariantJdpasoSchema, type StatusCodeVariantJdpaso } from "./status-code-variant-jdpaso.js";

export type EntityAccountFilter = {
  /**
   * The unique identifier for the event. The event ARN has the
   * arn:aws:health:event-region::event/SERVICE/EVENT_TYPE_CODE/EVENT_TYPE_PLUS_ID format. For
   * example, an event ARN might look like the following:
   * arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456
   */
  eventArn: string;
  /** The 12-digit Amazon Web Services account numbers that contains the affected entities. */
  awsAccountId?: string;
  /** A list of entity status codes. */
  statusCodes?: StatusCodeVariantJdpaso[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityAccountFilterSchema: Schema<EntityAccountFilter> = s.object<EntityAccountFilter>(
  {
    eventArn: s.string(),
    awsAccountId: s.optional(s.string()),
    statusCodes: s.optional(s.array(s.lazy(() => statusCodeVariantJdpasoSchema))),
  },
  { additionalProperties: s.json() },
);
