import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAffectedEntities = {
  AwsHealth20160804DescribeAffectedEntities: "AWSHealth_20160804.DescribeAffectedEntities",
} as const;
export type XAmzTargetDescribeAffectedEntities =
  | (typeof XAmzTargetDescribeAffectedEntities)[keyof typeof XAmzTargetDescribeAffectedEntities]
  | (string & {});

export const xAmzTargetDescribeAffectedEntitiesSchema: EnumSchema<XAmzTargetDescribeAffectedEntities> =
  s.enumOf<XAmzTargetDescribeAffectedEntities>(XAmzTargetDescribeAffectedEntities);
