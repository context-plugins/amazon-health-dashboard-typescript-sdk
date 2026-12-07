import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventTypes = {
  AwsHealth20160804DescribeEventTypes: "AWSHealth_20160804.DescribeEventTypes",
} as const;
export type XAmzTargetDescribeEventTypes =
  | (typeof XAmzTargetDescribeEventTypes)[keyof typeof XAmzTargetDescribeEventTypes]
  | (string & {});

export const xAmzTargetDescribeEventTypesSchema: EnumSchema<XAmzTargetDescribeEventTypes> =
  s.enumOf<XAmzTargetDescribeEventTypes>(XAmzTargetDescribeEventTypes);
