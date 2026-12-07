import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeAffectedEntitiesForOrganizationSchema,
  type XAmzTargetDescribeAffectedEntitiesForOrganization,
} from "../models/xamz-target-describe-affected-entities-for-organization.js";
import {
  xAmzTargetDescribeAffectedEntitiesSchema,
  type XAmzTargetDescribeAffectedEntities,
} from "../models/xamz-target-describe-affected-entities.js";
import {
  xAmzTargetDescribeEntityAggregatesSchema,
  type XAmzTargetDescribeEntityAggregates,
} from "../models/xamz-target-describe-entity-aggregates.js";
import {
  xAmzTargetDescribeEventAggregatesSchema,
  type XAmzTargetDescribeEventAggregates,
} from "../models/xamz-target-describe-event-aggregates.js";
import {
  xAmzTargetDescribeEventDetailsForOrganizationSchema,
  type XAmzTargetDescribeEventDetailsForOrganization,
} from "../models/xamz-target-describe-event-details-for-organization.js";
import {
  xAmzTargetDescribeEventDetailsSchema,
  type XAmzTargetDescribeEventDetails,
} from "../models/xamz-target-describe-event-details.js";
import {
  xAmzTargetDescribeEventTypesSchema,
  type XAmzTargetDescribeEventTypes,
} from "../models/xamz-target-describe-event-types.js";
import {
  xAmzTargetDescribeEventsForOrganizationSchema,
  type XAmzTargetDescribeEventsForOrganization,
} from "../models/xamz-target-describe-events-for-organization.js";
import {
  xAmzTargetDescribeEventsSchema,
  type XAmzTargetDescribeEvents,
} from "../models/xamz-target-describe-events.js";
import {
  xAmzTargetDescribeHealthServiceStatusForOrganizationSchema,
  type XAmzTargetDescribeHealthServiceStatusForOrganization,
} from "../models/xamz-target-describe-health-service-status-for-organization.js";
import {
  xAmzTargetDisableHealthServiceAccessForOrganizationSchema,
  type XAmzTargetDisableHealthServiceAccessForOrganization,
} from "../models/xamz-target-disable-health-service-access-for-organization.js";
import {
  xAmzTargetEnableHealthServiceAccessForOrganizationSchema,
  type XAmzTargetEnableHealthServiceAccessForOrganization,
} from "../models/xamz-target-enable-health-service-access-for-organization.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsHealthApisAndNotifications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Affected Accounts For Organization
   *
   * @remarks
   * Returns a list of accounts in the organization from Organizations that are affected by the
   * provided event. For more information about the different types of Health events, see Event.
   * Before you can call this operation, you must first enable Health to work with Organizations. To
   * do this, call the EnableHealthServiceAccessForOrganization operation from your organization's
   * management account. This API operation uses pagination. Specify the nextToken parameter in the
   * next request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAffectedAccountsForOrganization(
    request: AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAffectedAccountsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError,
      },
      options,
    );
  }

  /**
   * Describe Affected Entities
   *
   * @remarks
   * Returns a list of entities that have been affected by the specified events, based on the
   * specified filter criteria. Entities can refer to individual customer resources, groups of
   * customer resources, or any other construct, depending on the Amazon Web Services service.
   * Events that have impact beyond that of the affected entities, or where the extent of impact is
   * unknown, include at least one entity indicating this. At least one event ARN is required. This
   * API operation uses pagination. Specify the nextToken parameter in the next request to return
   * more results. This operation supports resource-level permissions. You can use this operation to
   * allow or deny access to specific Health events. For more information, see Resource- and
   * action-based conditions in the Health User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeAffectedEntitiesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAffectedEntities(
    request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAffectedEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAffectedEntitiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeAffectedEntitiesError,
      },
      options,
    );
  }

  /**
   * Describe Affected Entities For Organization
   *
   * @remarks
   * Returns a list of entities that have been affected by one or more events for one or more
   * accounts in your organization in Organizations, based on the filter criteria. Entities can
   * refer to individual customer resources, groups of customer resources, or any other construct,
   * depending on the Amazon Web Services service. At least one event Amazon Resource Name (ARN) and
   * account ID are required. Before you can call this operation, you must first enable Health to
   * work with Organizations. To do this, call the EnableHealthServiceAccessForOrganization
   * operation from your organization's management account. This API operation uses pagination.
   * Specify the nextToken parameter in the next request to return more results. This operation
   * doesn't support resource-level permissions. You can't use this operation to allow or deny
   * access to specific Health events. For more information, see Resource- and action-based
   * conditions in the Health User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAffectedEntitiesForOrganization(
    request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAffectedEntitiesForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAffectedEntitiesForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError,
      },
      options,
    );
  }

  /**
   * Describe Entity Aggregates
   *
   * @remarks
   * Returns the number of entities that are affected by each of the specified events.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEntityAggregates(
    request: AwsHealthApisAndNotifications.DescribeEntityAggregatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEntityAggregates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEntityAggregatesSchema,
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
   * Describe Event Aggregates
   *
   * @remarks
   * Returns the number of events of each event type (issue, scheduled change, and account
   * notification). If no filter is specified, the counts of all events in each category are
   * returned. This API operation uses pagination. Specify the nextToken parameter in the next
   * request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventAggregatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventAggregates(
    request: AwsHealthApisAndNotifications.DescribeEventAggregatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventAggregatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventAggregates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventAggregatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventAggregatesError,
      },
      options,
    );
  }

  /**
   * Describe Event Details
   *
   * @remarks
   * Returns detailed information about one or more specified events. Information includes standard
   * event data (Amazon Web Services Region, service, and so on, as returned by DescribeEvents), a
   * detailed event description, and possible additional metadata that depends upon the nature of
   * the event. Affected entities are not included. To retrieve the entities, use the
   * DescribeAffectedEntities operation. If a specified event can't be retrieved, an error message
   * is returned for that event. This operation supports resource-level permissions. You can use
   * this operation to allow or deny access to specific Health events. For more information, see
   * Resource- and action-based conditions in the Health User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventDetailsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventDetails(
    request: AwsHealthApisAndNotifications.DescribeEventDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventDetailsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventDetailsError,
      },
      options,
    );
  }

  /**
   * Describe Event Details For Organization
   *
   * @remarks
   * Returns detailed information about one or more specified events for one or more Amazon Web
   * Services accounts in your organization. This information includes standard event data (such as
   * the Amazon Web Services Region and service), an event description, and (depending on the event)
   * possible metadata. This operation doesn't return affected entities, such as the resources
   * related to the event. To return affected entities, use the
   * DescribeAffectedEntitiesForOrganization operation. Before you can call this operation, you must
   * first enable Health to work with Organizations. To do this, call the
   * EnableHealthServiceAccessForOrganization operation from your organization's management account.
   * When you call the DescribeEventDetailsForOrganization operation, specify the
   * organizationEventDetailFilters object in the request. Depending on the Health event type, note
   * the following differences: To return event details for a public event, you must specify a null
   * value for the awsAccountId parameter. If you specify an account ID for a public event, Health
   * returns an error message because public events aren't specific to an account. To return event
   * details for an event that is specific to an account i
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventDetailsForOrganization(
    request: AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventDetailsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventDetailsForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError,
      },
      options,
    );
  }

  /**
   * Describe Event Types
   *
   * @remarks
   * Returns the event types that meet the specified filter criteria. You can use this API operation
   * to find information about the Health event, such as the category, Amazon Web Services service,
   * and event code. The metadata for each event appears in the EventType object. If you don't
   * specify a filter criteria, the API operation returns all event types, in no particular order.
   * This API operation uses pagination. Specify the nextToken parameter in the next request to
   * return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventTypesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventTypes(
    request: AwsHealthApisAndNotifications.DescribeEventTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventTypesError,
      },
      options,
    );
  }

  /**
   * Describe Events
   *
   * @remarks
   * Returns information about events that meet the specified filter criteria. Events are returned
   * in a summary form and do not include the detailed description, any additional metadata that
   * depends on the event type, or any affected resources. To retrieve that information, use the
   * DescribeEventDetails and DescribeAffectedEntities operations. If no filter criteria are
   * specified, all events are returned. Results are sorted by lastModifiedTime, starting with the
   * most recent event. When you call the DescribeEvents operation and specify an entity for the
   * entityValues parameter, Health might return public events that aren't specific to that
   * resource. For example, if you call DescribeEvents and specify an ID for an Amazon Elastic
   * Compute Cloud (Amazon EC2) instance, Health might return events that aren't specific to that
   * resource or service. To get events that are specific to a service, use the services parameter
   * in the filter object. For more information, see Event. This API operation uses pagination.
   * Specify the nextToken parameter in the next request to return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEvents(
    request: AwsHealthApisAndNotifications.DescribeEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventsError,
      },
      options,
    );
  }

  /**
   * Describe Events For Organization
   *
   * @remarks
   * Returns information about events across your organization in Organizations. You can use
   * thefilters parameter to specify the events that you want to return. Events are returned in a
   * summary form and don't include the affected accounts, detailed description, any additional
   * metadata that depends on the event type, or any affected resources. To retrieve that
   * information, use the following operations: DescribeAffectedAccountsForOrganization
   * DescribeEventDetailsForOrganization DescribeAffectedEntitiesForOrganization If you don't
   * specify a filter, the DescribeEventsForOrganizations returns all events across your
   * organization. Results are sorted by lastModifiedTime, starting with the most recent event. For
   * more information about the different types of Health events, see Event. Before you can call
   * this operation, you must first enable Health to work with Organizations. To do this, call the
   * EnableHealthServiceAccessForOrganization operation from your organization's management account.
   * This API operation uses pagination. Specify the nextToken parameter in the next request to
   * return more results.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DescribeEventsForOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventsForOrganization(
    request: AwsHealthApisAndNotifications.DescribeEventsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventsForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DescribeEventsForOrganizationError,
      },
      options,
    );
  }

  /**
   * Describe Health Service Status For Organization
   *
   * @remarks
   * This operation provides status information on enabling or disabling Health to work with your
   * organization. To call this operation, you must use the organization's management account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeHealthServiceStatusForOrganization(
    request: AwsHealthApisAndNotifications.DescribeHealthServiceStatusForOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeHealthServiceStatusForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeHealthServiceStatusForOrganizationSchema,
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
   * Disable Health Service Access For Organization
   *
   * @remarks
   * Disables Health from working with Organizations. To call this operation, you must sign in to
   * the organization's management account. For more information, see Aggregating Health events in
   * the Health User Guide. This operation doesn't remove the service-linked role from the
   * management account in your organization. You must use the IAM console, API, or Command Line
   * Interface (CLI) to remove the service-linked role. For more information, see Deleting a
   * Service-Linked Role in the IAM User Guide. You can also disable the organizational feature by
   * using the Organizations DisableAWSServiceAccess API operation. After you call this operation,
   * Health stops aggregating events for all other Amazon Web Services accounts in your
   * organization. If you call the Health API operations for organizational view, Health returns an
   * error. Health continues to aggregate health events for your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableHealthServiceAccessForOrganization(
    request: AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableHealthServiceAccessForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisableHealthServiceAccessForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError,
      },
      options,
    );
  }

  /**
   * Enable Health Service Access For Organization
   *
   * @remarks
   * Enables Health to work with Organizations. You can use the organizational view feature to
   * aggregate events from all Amazon Web Services accounts in your organization in a centralized
   * location. This operation also creates a service-linked role for the management account in the
   * organization. To call this operation, you must meet the following requirements: You must have a
   * Business, Enterprise On-Ramp, or Enterprise Support plan from Amazon Web Services Support to
   * use the Health API. If you call the Health API from an Amazon Web Services account that doesn't
   * have a Business, Enterprise On-Ramp, or Enterprise Support plan, you receive a
   * SubscriptionRequiredException error. You must have permission to call this operation from the
   * organization's management account. For example IAM policies, see Health identity-based policy
   * examples. If you don't have the required support plan, you can instead use the Health console
   * to enable the organizational view feature. For more information, see Aggregating Health events
   * in the Health User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthDashboardError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableHealthServiceAccessForOrganization(
    request: AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableHealthServiceAccessForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetEnableHealthServiceAccessForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError,
      },
      options,
    );
  }
}

export namespace AwsHealthApisAndNotifications {
  export type DescribeAffectedAccountsForOrganizationRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DescribeAffectedAccountsForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAffectedAccountsForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAffectedEntitiesRequestParams = {
    xAmzTarget: XAmzTargetDescribeAffectedEntities;
  };

  export class DescribeAffectedEntitiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAffectedEntitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAffectedEntitiesForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetDescribeAffectedEntitiesForOrganization;
  };

  export class DescribeAffectedEntitiesForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAffectedEntitiesForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEntityAggregatesRequestParams = {
    xAmzTarget: XAmzTargetDescribeEntityAggregates;
  };

  export type DescribeEventAggregatesRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventAggregates;
  };

  export class DescribeEventAggregatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventAggregatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventDetailsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventDetails;
  };

  export class DescribeEventDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventDetailsForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventDetailsForOrganization;
  };

  export class DescribeEventDetailsForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventDetailsForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventTypesRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventTypes;
  };

  export class DescribeEventTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEvents;
  };

  export class DescribeEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventsForOrganization;
  };

  export class DescribeEventsForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventsForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeHealthServiceStatusForOrganizationRequest = {
    xAmzTarget: XAmzTargetDescribeHealthServiceStatusForOrganization;
  };

  export type DisableHealthServiceAccessForOrganizationRequest = {
    xAmzTarget: XAmzTargetDisableHealthServiceAccessForOrganization;
  };

  export class DisableHealthServiceAccessForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableHealthServiceAccessForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableHealthServiceAccessForOrganizationRequest = {
    xAmzTarget: XAmzTargetEnableHealthServiceAccessForOrganization;
  };

  export class EnableHealthServiceAccessForOrganizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableHealthServiceAccessForOrganizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
