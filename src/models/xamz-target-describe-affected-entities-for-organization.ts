import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAffectedEntitiesForOrganization = {
  AwsHealth20160804DescribeAffectedEntitiesForOrganization:
    "AWSHealth_20160804.DescribeAffectedEntitiesForOrganization",
} as const;
export type XAmzTargetDescribeAffectedEntitiesForOrganization =
  | (typeof XAmzTargetDescribeAffectedEntitiesForOrganization)[keyof typeof XAmzTargetDescribeAffectedEntitiesForOrganization]
  | (string & {});

export const xAmzTargetDescribeAffectedEntitiesForOrganizationSchema: EnumSchema<XAmzTargetDescribeAffectedEntitiesForOrganization> =
  s.enumOf<XAmzTargetDescribeAffectedEntitiesForOrganization>(
    XAmzTargetDescribeAffectedEntitiesForOrganization,
  );
