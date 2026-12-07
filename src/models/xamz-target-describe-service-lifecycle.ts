import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeServiceLifecycle = {
  AwsHealth20160804DescribeServiceLifecycle: "AWSHealth_20160804.DescribeServiceLifecycle",
} as const;
export type XAmzTargetDescribeServiceLifecycle =
  | (typeof XAmzTargetDescribeServiceLifecycle)[keyof typeof XAmzTargetDescribeServiceLifecycle]
  | (string & {});

export const xAmzTargetDescribeServiceLifecycleSchema: EnumSchema<XAmzTargetDescribeServiceLifecycle> =
  s.enumOf<XAmzTargetDescribeServiceLifecycle>(XAmzTargetDescribeServiceLifecycle);
