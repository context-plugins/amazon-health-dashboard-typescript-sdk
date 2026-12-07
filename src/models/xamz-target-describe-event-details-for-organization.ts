import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventDetailsForOrganization = {
  AwsHealth20160804DescribeEventDetailsForOrganization:
    "AWSHealth_20160804.DescribeEventDetailsForOrganization",
} as const;
export type XAmzTargetDescribeEventDetailsForOrganization =
  | (typeof XAmzTargetDescribeEventDetailsForOrganization)[keyof typeof XAmzTargetDescribeEventDetailsForOrganization]
  | (string & {});

export const xAmzTargetDescribeEventDetailsForOrganizationSchema: EnumSchema<XAmzTargetDescribeEventDetailsForOrganization> =
  s.enumOf<XAmzTargetDescribeEventDetailsForOrganization>(XAmzTargetDescribeEventDetailsForOrganization);
