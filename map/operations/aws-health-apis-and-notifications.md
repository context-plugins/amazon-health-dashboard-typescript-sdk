<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsHealthApisAndNotifications — operations

Accessor: `client.awsHealthApisAndNotifications` · Source: `src/resources/aws-health-apis-and-notifications.ts` · 13 operations · Request and error types: namespace `AwsHealthApisAndNotifications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-health-dashboard`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeAffectedAccountsForOrganization

- **Signature**: `describeAffectedAccountsForOrganization(request: AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError>`
- **Wire**: `POST /#DescribeAffectedAccountsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeAffectedEntities

- **Signature**: `describeAffectedEntities(request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesError>`
- **Wire**: `POST /#DescribeAffectedEntities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeAffectedEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeAffectedEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAffectedEntities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAffectedEntities` | `xAmzTargetDescribeAffectedEntitiesSchema` | `src/models/xamz-target-describe-affected-entities.ts` |

### describeAffectedEntitiesForOrganization

- **Signature**: `describeAffectedEntitiesForOrganization(request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError>`
- **Wire**: `POST /#DescribeAffectedEntitiesForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAffectedEntitiesForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAffectedEntitiesForOrganization` | `xAmzTargetDescribeAffectedEntitiesForOrganizationSchema` | `src/models/xamz-target-describe-affected-entities-for-organization.ts` |

### describeEntityAggregates

- **Signature**: `describeEntityAggregates(request: AwsHealthApisAndNotifications.DescribeEntityAggregatesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEntityAggregates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsHealthApisAndNotifications.DescribeEntityAggregatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEntityAggregates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEntityAggregates` | `xAmzTargetDescribeEntityAggregatesSchema` | `src/models/xamz-target-describe-entity-aggregates.ts` |

### describeEventAggregates

- **Signature**: `describeEventAggregates(request: AwsHealthApisAndNotifications.DescribeEventAggregatesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventAggregatesError>`
- **Wire**: `POST /#DescribeEventAggregates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventAggregatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventAggregatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventAggregates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventAggregates` | `xAmzTargetDescribeEventAggregatesSchema` | `src/models/xamz-target-describe-event-aggregates.ts` |

### describeEventDetails

- **Signature**: `describeEventDetails(request: AwsHealthApisAndNotifications.DescribeEventDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventDetailsError>`
- **Wire**: `POST /#DescribeEventDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventDetails` | `xAmzTargetDescribeEventDetailsSchema` | `src/models/xamz-target-describe-event-details.ts` |

### describeEventDetailsForOrganization

- **Signature**: `describeEventDetailsForOrganization(request: AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError>`
- **Wire**: `POST /#DescribeEventDetailsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventDetailsForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventDetailsForOrganization` | `xAmzTargetDescribeEventDetailsForOrganizationSchema` | `src/models/xamz-target-describe-event-details-for-organization.ts` |

### describeEventTypes

- **Signature**: `describeEventTypes(request: AwsHealthApisAndNotifications.DescribeEventTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventTypesError>`
- **Wire**: `POST /#DescribeEventTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventTypes` | `xAmzTargetDescribeEventTypesSchema` | `src/models/xamz-target-describe-event-types.ts` |

### describeEvents

- **Signature**: `describeEvents(request: AwsHealthApisAndNotifications.DescribeEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventsError>`
- **Wire**: `POST /#DescribeEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEvents` | `xAmzTargetDescribeEventsSchema` | `src/models/xamz-target-describe-events.ts` |

### describeEventsForOrganization

- **Signature**: `describeEventsForOrganization(request: AwsHealthApisAndNotifications.DescribeEventsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DescribeEventsForOrganizationError>`
- **Wire**: `POST /#DescribeEventsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DescribeEventsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DescribeEventsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventsForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventsForOrganization` | `xAmzTargetDescribeEventsForOrganizationSchema` | `src/models/xamz-target-describe-events-for-organization.ts` |

### describeHealthServiceStatusForOrganization

- **Signature**: `describeHealthServiceStatusForOrganization(request: AwsHealthApisAndNotifications.DescribeHealthServiceStatusForOrganizationRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeHealthServiceStatusForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsHealthApisAndNotifications.DescribeHealthServiceStatusForOrganizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeHealthServiceStatusForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeHealthServiceStatusForOrganization` | `xAmzTargetDescribeHealthServiceStatusForOrganizationSchema` | `src/models/xamz-target-describe-health-service-status-for-organization.ts` |

### disableHealthServiceAccessForOrganization

- **Signature**: `disableHealthServiceAccessForOrganization(request: AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationRequest, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError>`
- **Wire**: `POST /#DisableHealthServiceAccessForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableHealthServiceAccessForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableHealthServiceAccessForOrganization` | `xAmzTargetDisableHealthServiceAccessForOrganizationSchema` | `src/models/xamz-target-disable-health-service-access-for-organization.ts` |

### enableHealthServiceAccessForOrganization

- **Signature**: `enableHealthServiceAccessForOrganization(request: AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationRequest, options?: RequestOptions): ApiPromise<undefined, AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError>`
- **Wire**: `POST /#EnableHealthServiceAccessForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableHealthServiceAccessForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableHealthServiceAccessForOrganization` | `xAmzTargetEnableHealthServiceAccessForOrganizationSchema` | `src/models/xamz-target-enable-health-service-access-for-organization.ts` |

