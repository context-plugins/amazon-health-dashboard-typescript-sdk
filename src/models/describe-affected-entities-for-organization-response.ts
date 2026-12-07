import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { affectedEntitySchema, type AffectedEntity } from "./affected-entity.js";
import {
  organizationAffectedEntitiesErrorItemSchema,
  type OrganizationAffectedEntitiesErrorItem,
} from "./organization-affected-entities-error-item.js";

export type DescribeAffectedEntitiesForOrganizationResponse = {
  /**
   * A JSON set of elements including the awsAccountId and its entityArn, entityValue and its
   * entityArn, lastUpdatedTime, and statusCode.
   */
  entities?: AffectedEntity[];
  /**
   * A JSON set of elements of the failed response, including the awsAccountId, errorMessage,
   * errorName, and eventArn.
   */
  failedSet?: OrganizationAffectedEntitiesErrorItem[];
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

export const describeAffectedEntitiesForOrganizationResponseSchema: Schema<DescribeAffectedEntitiesForOrganizationResponse> =
  s.object<DescribeAffectedEntitiesForOrganizationResponse>(
    {
      entities: s.optional(s.array(s.lazy(() => affectedEntitySchema))),
      failedSet: s.optional(s.array(s.lazy(() => organizationAffectedEntitiesErrorItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
