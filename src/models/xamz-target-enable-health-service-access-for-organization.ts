import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableHealthServiceAccessForOrganization = {
  AwsHealth20160804EnableHealthServiceAccessForOrganization:
    "AWSHealth_20160804.EnableHealthServiceAccessForOrganization",
} as const;
export type XAmzTargetEnableHealthServiceAccessForOrganization =
  | (typeof XAmzTargetEnableHealthServiceAccessForOrganization)[keyof typeof XAmzTargetEnableHealthServiceAccessForOrganization]
  | (string & {});

export const xAmzTargetEnableHealthServiceAccessForOrganizationSchema: EnumSchema<XAmzTargetEnableHealthServiceAccessForOrganization> =
  s.enumOf<XAmzTargetEnableHealthServiceAccessForOrganization>(
    XAmzTargetEnableHealthServiceAccessForOrganization,
  );
