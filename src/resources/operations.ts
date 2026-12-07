import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsHealthApIsAndNotificationsOperationsApiSchema,
  type XAmzTargetAwsHealthApIsAndNotificationsOperationsApi,
} from "../models/xamz-target-aws-health-ap-is-and-notifications-operations-api.js";
import {
  xAmzTargetDescribeServiceLifecycleSchema,
  type XAmzTargetDescribeServiceLifecycle,
} from "../models/xamz-target-describe-service-lifecycle.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Entity Aggregates For Organization
   *
   * @remarks
   * Returns a list of entity aggregates for your Organizations that are affected by each of the
   * specified events.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEntityAggregatesForOrganization(
    request: Operations.DescribeEntityAggregatesForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEntityAggregatesForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsHealthApIsAndNotificationsOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Service Lifecycle
   *
   * @remarks
   * Returns lifecycle information for Amazon Web Services services, including end-of-life dates,
   * version recommendations, and lifecycle events.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeServiceLifecycleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeServiceLifecycle(
    request: Operations.DescribeServiceLifecycleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeServiceLifecycleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeServiceLifecycle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeServiceLifecycleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeServiceLifecycleError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DescribeEntityAggregatesForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetAwsHealthApIsAndNotificationsOperationsApi;
  };

  export type DescribeServiceLifecycleRequestParams = {
    xAmzTarget: XAmzTargetDescribeServiceLifecycle;
  };

  export class DescribeServiceLifecycleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeServiceLifecycleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
