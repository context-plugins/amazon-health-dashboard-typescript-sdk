import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEntityAggregates = {
  AwsHealth20160804DescribeEntityAggregates: "AWSHealth_20160804.DescribeEntityAggregates",
} as const;
export type XAmzTargetDescribeEntityAggregates =
  | (typeof XAmzTargetDescribeEntityAggregates)[keyof typeof XAmzTargetDescribeEntityAggregates]
  | (string & {});

export const xAmzTargetDescribeEntityAggregatesSchema: EnumSchema<XAmzTargetDescribeEntityAggregates> =
  s.enumOf<XAmzTargetDescribeEntityAggregates>(XAmzTargetDescribeEntityAggregates);
