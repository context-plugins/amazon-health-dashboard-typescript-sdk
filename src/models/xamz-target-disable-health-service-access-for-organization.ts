import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableHealthServiceAccessForOrganization = {
  AwsHealth20160804DisableHealthServiceAccessForOrganization:
    "AWSHealth_20160804.DisableHealthServiceAccessForOrganization",
} as const;
export type XAmzTargetDisableHealthServiceAccessForOrganization =
  | (typeof XAmzTargetDisableHealthServiceAccessForOrganization)[keyof typeof XAmzTargetDisableHealthServiceAccessForOrganization]
  | (string & {});

export const xAmzTargetDisableHealthServiceAccessForOrganizationSchema: EnumSchema<XAmzTargetDisableHealthServiceAccessForOrganization> =
  s.enumOf<XAmzTargetDisableHealthServiceAccessForOrganization>(
    XAmzTargetDisableHealthServiceAccessForOrganization,
  );
