<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 2 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-health-dashboard`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeEntityAggregatesForOrganization

- **Signature**: `describeEntityAggregatesForOrganization(request: Operations.DescribeEntityAggregatesForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEntityAggregatesForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEntityAggregatesForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsHealthApIsAndNotificationsOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsHealthApIsAndNotificationsOperationsApi` | `xAmzTargetAwsHealthApIsAndNotificationsOperationsApiSchema` | `src/models/xamz-target-aws-health-ap-is-and-notifications-operations-api.ts` |

### describeServiceLifecycle

- **Signature**: `describeServiceLifecycle(request: Operations.DescribeServiceLifecycleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeServiceLifecycleError>`
- **Wire**: `POST /#DescribeServiceLifecycle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonHealthDashboardError` with `kind: "api"`, an instance of `Operations.DescribeServiceLifecycleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeServiceLifecycleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeServiceLifecycle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeServiceLifecycle` | `xAmzTargetDescribeServiceLifecycleSchema` | `src/models/xamz-target-describe-service-lifecycle.ts` |

