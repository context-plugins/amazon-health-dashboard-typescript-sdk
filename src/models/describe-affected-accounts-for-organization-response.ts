import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventScopeCodeSchema, type EventScopeCode } from "./event-scope-code.js";

export type DescribeAffectedAccountsForOrganizationResponse = {
  /** A JSON set of elements of the affected accounts. */
  affectedAccounts?: string[];
  /**
   * This parameter specifies if the Health event is a public Amazon Web Services service event or
   * an account-specific event. If the eventScopeCode value is PUBLIC, then the affectedAccounts
   * value is always empty. If the eventScopeCode value is ACCOUNT_SPECIFIC, then the
   * affectedAccounts value lists the affected Amazon Web Services accounts in your organization.
   * For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have
   * Amazon Web Services accounts that use that service, those account IDs appear in the response.
   * If the eventScopeCode value is NONE, then the eventAr
   */
  eventScopeCode?: EventScopeCode;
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

export const describeAffectedAccountsForOrganizationResponseSchema: Schema<DescribeAffectedAccountsForOrganizationResponse> =
  s.object<DescribeAffectedAccountsForOrganizationResponse>(
    {
      affectedAccounts: s.optional(s.array(s.string())),
      eventScopeCode: s.optional(s.lazy(() => eventScopeCodeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
