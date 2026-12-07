# Reference

> Source: [AmazonHealthDashboardClient](src/client.ts)

## AwsHealthApisAndNotifications

> Source: [AwsHealthApisAndNotifications](src/resources/aws-health-apis-and-notifications.ts)

<details>
<summary><code>describeAffectedAccountsForOrganization(request: AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of accounts in the organization from Organizations that are affected by the provided event. For more information about the different types of Health events, see Event. Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the EnableHealthServiceAccessForOrganization operation from your organization's management account. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeAffectedAccountsForOrganization({
    xAmzTarget: XAmzTarget.AwsHealth20160804DescribeAffectedAccountsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeAffectedAccountsForOrganization({
    xAmzTarget: XAmzTarget.AwsHealth20160804DescribeAffectedAccountsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeAffectedAccountsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeAffectedAccountsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedAccountsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAffectedEntities(request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of entities that have been affected by the specified events, based on the specified filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. Events that have impact beyond that of the affected entities, or where the extent of impact is unknown, include at least one entity indicating this. At least one event ARN is required. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results. This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see Resource- and action-based conditions in the Health User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeAffectedEntities({
    xAmzTarget: XAmzTargetDescribeAffectedEntities.AwsHealth20160804DescribeAffectedEntities,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeAffectedEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeAffectedEntities({
    xAmzTarget: XAmzTargetDescribeAffectedEntities.AwsHealth20160804DescribeAffectedEntities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAffectedEntities](src/models/xamz-target-describe-affected-entities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeAffectedEntities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeAffectedEntitiesError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeAffectedEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAffectedEntitiesForOrganization(request: AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service. At least one event Amazon Resource Name (ARN) and account ID are required. Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the EnableHealthServiceAccessForOrganization operation from your organization's management account. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results. This operation doesn't support resource-level permissions. You can't use this operation to allow or deny access to specific Health events. For more information, see Resource- and action-based conditions in the Health User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeAffectedEntitiesForOrganization({
    xAmzTarget:
      XAmzTargetDescribeAffectedEntitiesForOrganization.AwsHealth20160804DescribeAffectedEntitiesForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeAffectedEntitiesForOrganization({
    xAmzTarget:
      XAmzTargetDescribeAffectedEntitiesForOrganization.AwsHealth20160804DescribeAffectedEntitiesForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAffectedEntitiesForOrganization](src/models/xamz-target-describe-affected-entities-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeAffectedEntitiesForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeAffectedEntitiesForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeAffectedEntitiesForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEntityAggregates(request: AwsHealthApisAndNotifications.DescribeEntityAggregatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of entities that are affected by each of the specified events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEntityAggregates({
    xAmzTarget: XAmzTargetDescribeEntityAggregates.AwsHealth20160804DescribeEntityAggregates,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEntityAggregates({
    xAmzTarget: XAmzTargetDescribeEntityAggregates.AwsHealth20160804DescribeEntityAggregates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEntityAggregates](src/models/xamz-target-describe-entity-aggregates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEntityAggregates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEntityAggregates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventAggregates(request: AwsHealthApisAndNotifications.DescribeEventAggregatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventAggregatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEventAggregates({
    xAmzTarget: XAmzTargetDescribeEventAggregates.AwsHealth20160804DescribeEventAggregates,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventAggregatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEventAggregates({
    xAmzTarget: XAmzTargetDescribeEventAggregates.AwsHealth20160804DescribeEventAggregates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventAggregates](src/models/xamz-target-describe-event-aggregates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEventAggregates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventAggregatesError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEventAggregates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventAggregatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventDetails(request: AwsHealthApisAndNotifications.DescribeEventDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about one or more specified events. Information includes standard event data (Amazon Web Services Region, service, and so on, as returned by DescribeEvents), a detailed event description, and possible additional metadata that depends upon the nature of the event. Affected entities are not included. To retrieve the entities, use the DescribeAffectedEntities operation. If a specified event can't be retrieved, an error message is returned for that event. This operation supports resource-level permissions. You can use this operation to allow or deny access to specific Health events. For more information, see Resource- and action-based conditions in the Health User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEventDetails({
    xAmzTarget: XAmzTargetDescribeEventDetails.AwsHealth20160804DescribeEventDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEventDetails({ xAmzTarget: XAmzTargetDescribeEventDetails.AwsHealth20160804DescribeEventDetails })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventDetails](src/models/xamz-target-describe-event-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEventDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventDetailsError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEventDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventDetailsForOrganization(request: AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about one or more specified events for one or more Amazon Web Services accounts in your organization. This information includes standard event data (such as the Amazon Web Services Region and service), an event description, and (depending on the event) possible metadata. This operation doesn't return affected entities, such as the resources related to the event. To return affected entities, use the DescribeAffectedEntitiesForOrganization operation. Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the EnableHealthServiceAccessForOrganization operation from your organization's management account. When you call the DescribeEventDetailsForOrganization operation, specify the organizationEventDetailFilters object in the request. Depending on the Health event type, note the following differences: To return event details for a public event, you must specify a null value for the awsAccountId parameter. If you specify an account ID for a public event, Health returns an error message because public events aren't specific to an account. To return event details for an event that is specific to an account i

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEventDetailsForOrganization({
    xAmzTarget:
      XAmzTargetDescribeEventDetailsForOrganization.AwsHealth20160804DescribeEventDetailsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEventDetailsForOrganization({
    xAmzTarget:
      XAmzTargetDescribeEventDetailsForOrganization.AwsHealth20160804DescribeEventDetailsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventDetailsForOrganization](src/models/xamz-target-describe-event-details-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEventDetailsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEventDetailsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventDetailsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventTypes(request: AwsHealthApisAndNotifications.DescribeEventTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the EventType object. If you don't specify a filter criteria, the API operation returns all event types, in no particular order. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEventTypes({
    xAmzTarget: XAmzTargetDescribeEventTypes.AwsHealth20160804DescribeEventTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEventTypes({ xAmzTarget: XAmzTargetDescribeEventTypes.AwsHealth20160804DescribeEventTypes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventTypes](src/models/xamz-target-describe-event-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEventTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventTypesError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEventTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEvents(request: AwsHealthApisAndNotifications.DescribeEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about events that meet the specified filter criteria. Events are returned in a summary form and do not include the detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the DescribeEventDetails and DescribeAffectedEntities operations. If no filter criteria are specified, all events are returned. Results are sorted by lastModifiedTime, starting with the most recent event. When you call the DescribeEvents operation and specify an entity for the entityValues parameter, Health might return public events that aren't specific to that resource. For example, if you call DescribeEvents and specify an ID for an Amazon Elastic Compute Cloud (Amazon EC2) instance, Health might return events that aren't specific to that resource or service. To get events that are specific to a service, use the services parameter in the filter object. For more information, see Event. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEvents({
    xAmzTarget: XAmzTargetDescribeEvents.AwsHealth20160804DescribeEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEvents({ xAmzTarget: XAmzTargetDescribeEvents.AwsHealth20160804DescribeEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEvents](src/models/xamz-target-describe-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventsError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventsForOrganization(request: AwsHealthApisAndNotifications.DescribeEventsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DescribeEventsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about events across your organization in Organizations. You can use thefilters parameter to specify the events that you want to return. Events are returned in a summary form and don't include the affected accounts, detailed description, any additional metadata that depends on the event type, or any affected resources. To retrieve that information, use the following operations: DescribeAffectedAccountsForOrganization DescribeEventDetailsForOrganization DescribeAffectedEntitiesForOrganization If you don't specify a filter, the DescribeEventsForOrganizations returns all events across your organization. Results are sorted by lastModifiedTime, starting with the most recent event. For more information about the different types of Health events, see Event. Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the EnableHealthServiceAccessForOrganization operation from your organization's management account. This API operation uses pagination. Specify the nextToken parameter in the next request to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeEventsForOrganization({
    xAmzTarget: XAmzTargetDescribeEventsForOrganization.AwsHealth20160804DescribeEventsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DescribeEventsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeEventsForOrganization({
    xAmzTarget: XAmzTargetDescribeEventsForOrganization.AwsHealth20160804DescribeEventsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventsForOrganization](src/models/xamz-target-describe-events-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeEventsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DescribeEventsForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeEventsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DescribeEventsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeHealthServiceStatusForOrganization(request: AwsHealthApisAndNotifications.DescribeHealthServiceStatusForOrganizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation provides status information on enabling or disabling Health to work with your organization. To call this operation, you must use the organization's management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.describeHealthServiceStatusForOrganization({
    xAmzTarget:
      XAmzTargetDescribeHealthServiceStatusForOrganization.AwsHealth20160804DescribeHealthServiceStatusForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .describeHealthServiceStatusForOrganization({
    xAmzTarget:
      XAmzTargetDescribeHealthServiceStatusForOrganization.AwsHealth20160804DescribeHealthServiceStatusForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeHealthServiceStatusForOrganization](src/models/xamz-target-describe-health-service-status-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.describeHealthServiceStatusForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsHealthApisAndNotifications.describeHealthServiceStatusForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableHealthServiceAccessForOrganization(request: AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables Health from working with Organizations. To call this operation, you must sign in to the organization's management account. For more information, see Aggregating Health events in the Health User Guide. This operation doesn't remove the service-linked role from the management account in your organization. You must use the IAM console, API, or Command Line Interface (CLI) to remove the service-linked role. For more information, see Deleting a Service-Linked Role in the IAM User Guide. You can also disable the organizational feature by using the Organizations DisableAWSServiceAccess API operation. After you call this operation, Health stops aggregating events for all other Amazon Web Services accounts in your organization. If you call the Health API operations for organizational view, Health returns an error. Health continues to aggregate health events for your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.disableHealthServiceAccessForOrganization({
    xAmzTarget:
      XAmzTargetDisableHealthServiceAccessForOrganization.AwsHealth20160804DisableHealthServiceAccessForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .disableHealthServiceAccessForOrganization({
    xAmzTarget:
      XAmzTargetDisableHealthServiceAccessForOrganization.AwsHealth20160804DisableHealthServiceAccessForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableHealthServiceAccessForOrganization](src/models/xamz-target-disable-health-service-access-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.disableHealthServiceAccessForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.disableHealthServiceAccessForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.DisableHealthServiceAccessForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableHealthServiceAccessForOrganization(request: AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables Health to work with Organizations. You can use the organizational view feature to aggregate events from all Amazon Web Services accounts in your organization in a centralized location. This operation also creates a service-linked role for the management account in the organization. To call this operation, you must meet the following requirements: You must have a Business, Enterprise On-Ramp, or Enterprise Support plan from Amazon Web Services Support to use the Health API. If you call the Health API from an Amazon Web Services account that doesn't have a Business, Enterprise On-Ramp, or Enterprise Support plan, you receive a SubscriptionRequiredException error. You must have permission to call this operation from the organization's management account. For example IAM policies, see Health identity-based policy examples. If you don't have the required support plan, you can instead use the Health console to enable the organizational view feature. For more information, see Aggregating Health events in the Health User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsHealthApisAndNotifications.enableHealthServiceAccessForOrganization({
    xAmzTarget:
      XAmzTargetEnableHealthServiceAccessForOrganization.AwsHealth20160804EnableHealthServiceAccessForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsHealthApisAndNotifications
  .enableHealthServiceAccessForOrganization({
    xAmzTarget:
      XAmzTargetEnableHealthServiceAccessForOrganization.AwsHealth20160804EnableHealthServiceAccessForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableHealthServiceAccessForOrganization](src/models/xamz-target-enable-health-service-access-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsHealthApisAndNotifications.enableHealthServiceAccessForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError](src/resources/aws-health-apis-and-notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsHealthApisAndNotifications.enableHealthServiceAccessForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsHealthApisAndNotifications.EnableHealthServiceAccessForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>describeEntityAggregatesForOrganization(request: Operations.DescribeEntityAggregatesForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of entity aggregates for your Organizations that are affected by each of the specified events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEntityAggregatesForOrganization({
    xAmzTarget:
      XAmzTargetAwsHealthApIsAndNotificationsOperationsApi.AwsHealth20160804DescribeEntityAggregatesForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEntityAggregatesForOrganization({
    xAmzTarget:
      XAmzTargetAwsHealthApIsAndNotificationsOperationsApi.AwsHealth20160804DescribeEntityAggregatesForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsHealthApIsAndNotificationsOperationsApi](src/models/xamz-target-aws-health-ap-is-and-notifications-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEntityAggregatesForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEntityAggregatesForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeServiceLifecycle(request: Operations.DescribeServiceLifecycleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeServiceLifecycleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns lifecycle information for Amazon Web Services services, including end-of-life dates, version recommendations, and lifecycle events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeServiceLifecycle({
    xAmzTarget: XAmzTargetDescribeServiceLifecycle.AwsHealth20160804DescribeServiceLifecycle,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeServiceLifecycleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeServiceLifecycle({
    xAmzTarget: XAmzTargetDescribeServiceLifecycle.AwsHealth20160804DescribeServiceLifecycle,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeServiceLifecycle](src/models/xamz-target-describe-service-lifecycle.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeServiceLifecycle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeServiceLifecycleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeServiceLifecycle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeServiceLifecycleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthDashboardError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

