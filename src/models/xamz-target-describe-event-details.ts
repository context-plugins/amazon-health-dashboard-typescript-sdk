import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventDetails = {
  AwsHealth20160804DescribeEventDetails: "AWSHealth_20160804.DescribeEventDetails",
} as const;
export type XAmzTargetDescribeEventDetails =
  | (typeof XAmzTargetDescribeEventDetails)[keyof typeof XAmzTargetDescribeEventDetails]
  | (string & {});

export const xAmzTargetDescribeEventDetailsSchema: EnumSchema<XAmzTargetDescribeEventDetails> =
  s.enumOf<XAmzTargetDescribeEventDetails>(XAmzTargetDescribeEventDetails);
