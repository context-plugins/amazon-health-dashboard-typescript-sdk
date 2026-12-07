export { AmazonHealthDashboardClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AwsHealthApisAndNotifications } from "./resources/aws-health-apis-and-notifications.js";
export { Operations } from "./resources/operations.js";

export {
  accountEntityAggregateSchema,
  type AccountEntityAggregate,
} from "./models/account-entity-aggregate.js";
export { Actionability, actionabilitySchema } from "./models/actionability.js";
export {
  ActionabilityVariantSfrskf,
  actionabilityVariantSfrskfSchema,
} from "./models/actionability-variant-sfrskf.js";
export { affectedEntitySchema, type AffectedEntity } from "./models/affected-entity.js";
export { Category, categorySchema } from "./models/category.js";
export {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "./models/concurrent-modification-exception.js";
export {
  concurrentModificationExceptionErrorSchema,
  type ConcurrentModificationExceptionError,
} from "./models/concurrent-modification-exception-error.js";
export { dateTimeRangeSchema, type DateTimeRange } from "./models/date-time-range.js";
export {
  describeAffectedAccountsForOrganizationRequestSchema,
  type DescribeAffectedAccountsForOrganizationRequest,
} from "./models/describe-affected-accounts-for-organization-request.js";
export {
  describeAffectedAccountsForOrganizationResponseSchema,
  type DescribeAffectedAccountsForOrganizationResponse,
} from "./models/describe-affected-accounts-for-organization-response.js";
export {
  describeAffectedEntitiesForOrganizationRequestSchema,
  type DescribeAffectedEntitiesForOrganizationRequest,
} from "./models/describe-affected-entities-for-organization-request.js";
export {
  describeAffectedEntitiesForOrganizationResponseSchema,
  type DescribeAffectedEntitiesForOrganizationResponse,
} from "./models/describe-affected-entities-for-organization-response.js";
export {
  describeAffectedEntitiesRequestSchema,
  type DescribeAffectedEntitiesRequest,
} from "./models/describe-affected-entities-request.js";
export {
  describeAffectedEntitiesResponseSchema,
  type DescribeAffectedEntitiesResponse,
} from "./models/describe-affected-entities-response.js";
export {
  describeEntityAggregatesForOrganizationRequestSchema,
  type DescribeEntityAggregatesForOrganizationRequest,
} from "./models/describe-entity-aggregates-for-organization-request.js";
export {
  describeEntityAggregatesForOrganizationResponseSchema,
  type DescribeEntityAggregatesForOrganizationResponse,
} from "./models/describe-entity-aggregates-for-organization-response.js";
export {
  describeEntityAggregatesRequestSchema,
  type DescribeEntityAggregatesRequest,
} from "./models/describe-entity-aggregates-request.js";
export {
  describeEntityAggregatesResponseSchema,
  type DescribeEntityAggregatesResponse,
} from "./models/describe-entity-aggregates-response.js";
export {
  describeEventAggregatesRequestSchema,
  type DescribeEventAggregatesRequest,
} from "./models/describe-event-aggregates-request.js";
export {
  describeEventAggregatesResponseSchema,
  type DescribeEventAggregatesResponse,
} from "./models/describe-event-aggregates-response.js";
export {
  describeEventDetailsForOrganizationRequestSchema,
  type DescribeEventDetailsForOrganizationRequest,
} from "./models/describe-event-details-for-organization-request.js";
export {
  describeEventDetailsForOrganizationResponseSchema,
  type DescribeEventDetailsForOrganizationResponse,
} from "./models/describe-event-details-for-organization-response.js";
export {
  describeEventDetailsRequestSchema,
  type DescribeEventDetailsRequest,
} from "./models/describe-event-details-request.js";
export {
  describeEventDetailsResponseSchema,
  type DescribeEventDetailsResponse,
} from "./models/describe-event-details-response.js";
export {
  describeEventTypesRequestSchema,
  type DescribeEventTypesRequest,
} from "./models/describe-event-types-request.js";
export {
  describeEventTypesResponseSchema,
  type DescribeEventTypesResponse,
} from "./models/describe-event-types-response.js";
export {
  describeEventsForOrganizationRequestSchema,
  type DescribeEventsForOrganizationRequest,
} from "./models/describe-events-for-organization-request.js";
export {
  describeEventsForOrganizationResponseSchema,
  type DescribeEventsForOrganizationResponse,
} from "./models/describe-events-for-organization-response.js";
export { describeEventsRequestSchema, type DescribeEventsRequest } from "./models/describe-events-request.js";
export {
  describeEventsResponseSchema,
  type DescribeEventsResponse,
} from "./models/describe-events-response.js";
export {
  describeHealthServiceStatusForOrganizationResponseSchema,
  type DescribeHealthServiceStatusForOrganizationResponse,
} from "./models/describe-health-service-status-for-organization-response.js";
export {
  describeServiceLifecycleRequestSchema,
  type DescribeServiceLifecycleRequest,
} from "./models/describe-service-lifecycle-request.js";
export {
  describeServiceLifecycleResponseSchema,
  type DescribeServiceLifecycleResponse,
} from "./models/describe-service-lifecycle-response.js";
export { entityAccountFilterSchema, type EntityAccountFilter } from "./models/entity-account-filter.js";
export { entityAggregateSchema, type EntityAggregate } from "./models/entity-aggregate.js";
export { entityFilterSchema, type EntityFilter } from "./models/entity-filter.js";
export { eventSchema, type Event } from "./models/event.js";
export { eventAccountFilterSchema, type EventAccountFilter } from "./models/event-account-filter.js";
export { eventAggregateSchema, type EventAggregate } from "./models/event-aggregate.js";
export { eventDescriptionSchema, type EventDescription } from "./models/event-description.js";
export { eventDetailsSchema, type EventDetails } from "./models/event-details.js";
export {
  eventDetailsErrorItemSchema,
  type EventDetailsErrorItem,
} from "./models/event-details-error-item.js";
export { eventFilterSchema, type EventFilter } from "./models/event-filter.js";
export { EventScopeCode, eventScopeCodeSchema } from "./models/event-scope-code.js";
export { EventStatusCode, eventStatusCodeSchema } from "./models/event-status-code.js";
export { eventTypeSchema, type EventType } from "./models/event-type.js";
export { EventTypeCategory, eventTypeCategorySchema } from "./models/event-type-category.js";
export {
  EventTypeCategoryVariantEipahs,
  eventTypeCategoryVariantEipahsSchema,
} from "./models/event-type-category-variant-eipahs.js";
export { eventTypeFilterSchema, type EventTypeFilter } from "./models/event-type-filter.js";
export {
  invalidPaginationTokenSchema,
  type InvalidPaginationToken,
} from "./models/invalid-pagination-token.js";
export {
  invalidPaginationTokenErrorSchema,
  type InvalidPaginationTokenError,
} from "./models/invalid-pagination-token-error.js";
export { lifecycleEventSchema, type LifecycleEvent } from "./models/lifecycle-event.js";
export {
  organizationAffectedEntitiesErrorItemSchema,
  type OrganizationAffectedEntitiesErrorItem,
} from "./models/organization-affected-entities-error-item.js";
export {
  organizationEntityAggregateSchema,
  type OrganizationEntityAggregate,
} from "./models/organization-entity-aggregate.js";
export { organizationEventSchema, type OrganizationEvent } from "./models/organization-event.js";
export {
  organizationEventDetailsSchema,
  type OrganizationEventDetails,
} from "./models/organization-event-details.js";
export {
  organizationEventDetailsErrorItemSchema,
  type OrganizationEventDetailsErrorItem,
} from "./models/organization-event-details-error-item.js";
export {
  organizationEventFilterSchema,
  type OrganizationEventFilter,
} from "./models/organization-event-filter.js";
export { Persona, personaSchema } from "./models/persona.js";
export { serviceLifecycleSchema, type ServiceLifecycle } from "./models/service-lifecycle.js";
export {
  serviceLifecycleFilterSchema,
  type ServiceLifecycleFilter,
} from "./models/service-lifecycle-filter.js";
export { StatusCode, statusCodeSchema } from "./models/status-code.js";
export { StatusCodeOpen, statusCodeOpenSchema } from "./models/status-code-open.js";
export {
  StatusCodeVariantJdpaso,
  statusCodeVariantJdpasoSchema,
} from "./models/status-code-variant-jdpaso.js";
export { unsupportedLocaleSchema, type UnsupportedLocale } from "./models/unsupported-locale.js";
export {
  unsupportedLocaleErrorSchema,
  type UnsupportedLocaleError,
} from "./models/unsupported-locale-error.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsHealthApIsAndNotificationsOperationsApi,
  xAmzTargetAwsHealthApIsAndNotificationsOperationsApiSchema,
} from "./models/xamz-target-aws-health-ap-is-and-notifications-operations-api.js";
export {
  XAmzTargetDescribeAffectedEntities,
  xAmzTargetDescribeAffectedEntitiesSchema,
} from "./models/xamz-target-describe-affected-entities.js";
export {
  XAmzTargetDescribeAffectedEntitiesForOrganization,
  xAmzTargetDescribeAffectedEntitiesForOrganizationSchema,
} from "./models/xamz-target-describe-affected-entities-for-organization.js";
export {
  XAmzTargetDescribeEntityAggregates,
  xAmzTargetDescribeEntityAggregatesSchema,
} from "./models/xamz-target-describe-entity-aggregates.js";
export {
  XAmzTargetDescribeEventAggregates,
  xAmzTargetDescribeEventAggregatesSchema,
} from "./models/xamz-target-describe-event-aggregates.js";
export {
  XAmzTargetDescribeEventDetails,
  xAmzTargetDescribeEventDetailsSchema,
} from "./models/xamz-target-describe-event-details.js";
export {
  XAmzTargetDescribeEventDetailsForOrganization,
  xAmzTargetDescribeEventDetailsForOrganizationSchema,
} from "./models/xamz-target-describe-event-details-for-organization.js";
export {
  XAmzTargetDescribeEventTypes,
  xAmzTargetDescribeEventTypesSchema,
} from "./models/xamz-target-describe-event-types.js";
export {
  XAmzTargetDescribeEvents,
  xAmzTargetDescribeEventsSchema,
} from "./models/xamz-target-describe-events.js";
export {
  XAmzTargetDescribeEventsForOrganization,
  xAmzTargetDescribeEventsForOrganizationSchema,
} from "./models/xamz-target-describe-events-for-organization.js";
export {
  XAmzTargetDescribeHealthServiceStatusForOrganization,
  xAmzTargetDescribeHealthServiceStatusForOrganizationSchema,
} from "./models/xamz-target-describe-health-service-status-for-organization.js";
export {
  XAmzTargetDescribeServiceLifecycle,
  xAmzTargetDescribeServiceLifecycleSchema,
} from "./models/xamz-target-describe-service-lifecycle.js";
export {
  XAmzTargetDisableHealthServiceAccessForOrganization,
  xAmzTargetDisableHealthServiceAccessForOrganizationSchema,
} from "./models/xamz-target-disable-health-service-access-for-organization.js";
export {
  XAmzTargetEnableHealthServiceAccessForOrganization,
  xAmzTargetEnableHealthServiceAccessForOrganizationSchema,
} from "./models/xamz-target-enable-health-service-access-for-organization.js";

export {
  CoreError as AmazonHealthDashboardError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
