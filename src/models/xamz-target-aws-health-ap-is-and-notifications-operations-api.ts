import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsHealthApIsAndNotificationsOperationsApi = {
  AwsHealth20160804DescribeEntityAggregatesForOrganization:
    "AWSHealth_20160804.DescribeEntityAggregatesForOrganization",
} as const;
export type XAmzTargetAwsHealthApIsAndNotificationsOperationsApi =
  | (typeof XAmzTargetAwsHealthApIsAndNotificationsOperationsApi)[keyof typeof XAmzTargetAwsHealthApIsAndNotificationsOperationsApi]
  | (string & {});

export const xAmzTargetAwsHealthApIsAndNotificationsOperationsApiSchema: EnumSchema<XAmzTargetAwsHealthApIsAndNotificationsOperationsApi> =
  s.enumOf<XAmzTargetAwsHealthApIsAndNotificationsOperationsApi>(
    XAmzTargetAwsHealthApIsAndNotificationsOperationsApi,
  );
