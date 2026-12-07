import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventAggregates = {
  AwsHealth20160804DescribeEventAggregates: "AWSHealth_20160804.DescribeEventAggregates",
} as const;
export type XAmzTargetDescribeEventAggregates =
  | (typeof XAmzTargetDescribeEventAggregates)[keyof typeof XAmzTargetDescribeEventAggregates]
  | (string & {});

export const xAmzTargetDescribeEventAggregatesSchema: EnumSchema<XAmzTargetDescribeEventAggregates> =
  s.enumOf<XAmzTargetDescribeEventAggregates>(XAmzTargetDescribeEventAggregates);
