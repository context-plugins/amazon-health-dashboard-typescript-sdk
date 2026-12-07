import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventsForOrganization = {
  AwsHealth20160804DescribeEventsForOrganization: "AWSHealth_20160804.DescribeEventsForOrganization",
} as const;
export type XAmzTargetDescribeEventsForOrganization =
  | (typeof XAmzTargetDescribeEventsForOrganization)[keyof typeof XAmzTargetDescribeEventsForOrganization]
  | (string & {});

export const xAmzTargetDescribeEventsForOrganizationSchema: EnumSchema<XAmzTargetDescribeEventsForOrganization> =
  s.enumOf<XAmzTargetDescribeEventsForOrganization>(XAmzTargetDescribeEventsForOrganization);
