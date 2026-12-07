import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeHealthServiceStatusForOrganization = {
  AwsHealth20160804DescribeHealthServiceStatusForOrganization:
    "AWSHealth_20160804.DescribeHealthServiceStatusForOrganization",
} as const;
export type XAmzTargetDescribeHealthServiceStatusForOrganization =
  | (typeof XAmzTargetDescribeHealthServiceStatusForOrganization)[keyof typeof XAmzTargetDescribeHealthServiceStatusForOrganization]
  | (string & {});

export const xAmzTargetDescribeHealthServiceStatusForOrganizationSchema: EnumSchema<XAmzTargetDescribeHealthServiceStatusForOrganization> =
  s.enumOf<XAmzTargetDescribeHealthServiceStatusForOrganization>(
    XAmzTargetDescribeHealthServiceStatusForOrganization,
  );
