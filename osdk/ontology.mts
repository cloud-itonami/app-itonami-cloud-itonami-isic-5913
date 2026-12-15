import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5913 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDistributionRecord = defineObject({
  apiName: "DistributionRecord",
  displayName: "Distribution Record",
  pluralDisplayName: "Distribution Records",
  description: "A logged record of a distribution activity for a motion picture, video, or television programme, capturing format, channel, and territorial scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleReference: str(),
    distributionFormat: str(),
    territoryCode: str(),
    logTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseOperation = defineObject({
  apiName: "ReleaseOperation",
  displayName: "Release Operation",
  pluralDisplayName: "Release Operations",
  description: "A proposed or scheduled release operation for a title, tracking the lifecycle from proposal through approval to execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleReference: str(),
    scheduledReleaseDate: ts(),
    releaseWindow: str(),
    approvalStatus: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRightsConcern = defineObject({
  apiName: "RightsConcern",
  displayName: "Rights Concern",
  pluralDisplayName: "Rights Concerns",
  description: "A flagged concern regarding intellectual property rights, licensing, or usage restrictions associated with a title.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleReference: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryCoordination = defineObject({
  apiName: "DeliveryCoordination",
  displayName: "Delivery Coordination",
  pluralDisplayName: "Delivery Coordinations",
  description: "A coordination record for physical or digital delivery of content to a distribution partner or channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleReference: str(),
    deliveryChannel: str(),
    deliveryDate: ts(),
    partnerIdentifier: str(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceOversight = defineObject({
  apiName: "GovernanceOversight",
  displayName: "Governance Oversight",
  pluralDisplayName: "Governance Oversights",
  description: "A record of Governor oversight activity including proposal review, advisory input, and decision outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalReference: str(),
    oversightPhase: str(),
    advisorInput: str(),
    governorVerdict: str(),
    reviewTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitleRegistry = defineObject({
  apiName: "TitleRegistry",
  displayName: "Title Registry",
  pluralDisplayName: "Title Registrys",
  description: "A verified registry entry for a motion picture, video, or television programme title, serving as the authoritative source for Governor title-verification checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleName: str(),
    productionYear: int(),
    isRegistered: bool(),
    registrationDate: ts(),
    rightsHolderIdentifier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTitleHasDistributionRecord = defineLink({
  apiName: "titleHasDistributionRecord",
  one: {
    object: objTitleRegistry,
    metadata: {
      apiName: "distributionRecords",
      displayName: "distributionRecords",
      pluralDisplayName: "distributionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionRecord,
    metadata: {
      apiName: "titleRegistry",
      displayName: "titleRegistry",
      pluralDisplayName: "titleRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasReleaseOperation = defineLink({
  apiName: "titleHasReleaseOperation",
  one: {
    object: objTitleRegistry,
    metadata: {
      apiName: "releaseOperations",
      displayName: "releaseOperations",
      pluralDisplayName: "releaseOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseOperation,
    metadata: {
      apiName: "titleRegistry",
      displayName: "titleRegistry",
      pluralDisplayName: "titleRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasRightsConcern = defineLink({
  apiName: "titleHasRightsConcern",
  one: {
    object: objTitleRegistry,
    metadata: {
      apiName: "rightsConcerns",
      displayName: "rightsConcerns",
      pluralDisplayName: "rightsConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRightsConcern,
    metadata: {
      apiName: "titleRegistry",
      displayName: "titleRegistry",
      pluralDisplayName: "titleRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseOperationHasGovernanceOversight = defineLink({
  apiName: "releaseOperationHasGovernanceOversight",
  one: {
    object: objReleaseOperation,
    metadata: {
      apiName: "governanceOversights",
      displayName: "governanceOversights",
      pluralDisplayName: "governanceOversights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceOversight,
    metadata: {
      apiName: "releaseOperation",
      displayName: "releaseOperation",
      pluralDisplayName: "releaseOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleHasDeliveryCoordination = defineLink({
  apiName: "titleHasDeliveryCoordination",
  one: {
    object: objTitleRegistry,
    metadata: {
      apiName: "deliveryCoordinations",
      displayName: "deliveryCoordinations",
      pluralDisplayName: "deliveryCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryCoordination,
    metadata: {
      apiName: "titleRegistry",
      displayName: "titleRegistry",
      pluralDisplayName: "titleRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogDistributionRecord = defineCreateObjectAction({
  objectType: objDistributionRecord,
  apiName: "log-distribution-record",
  displayName: "Log Distribution Record",
  description: "Creates a new distribution record for a verified title, proposing the activity for Governor review. Only permitted in Phase 1+ with approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleReference: reqStr(),
    distributionFormat: reqStr(),
    territoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReleaseOperation = defineCreateObjectAction({
  objectType: objReleaseOperation,
  apiName: "schedule-release-operation",
  displayName: "Schedule Release Operation",
  description: "Proposes a new release operation for a title, specifying the scheduled date and distribution window. Subject to Governor title-verification and propose-effect checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleReference: reqStr(),
    scheduledReleaseDate: reqTs(),
    releaseWindow: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRightsConcern = defineCreateObjectAction({
  objectType: objRightsConcern,
  apiName: "flag-rights-concern",
  displayName: "Flag Rights Concern",
  description: "Flags a rights-related concern against a title, recording the concern type and severity for Governor and advisor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleReference: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateDelivery = defineCreateObjectAction({
  objectType: objDeliveryCoordination,
  apiName: "coordinate-delivery",
  displayName: "Coordinate Delivery",
  description: "Proposes a delivery coordination for a title to a specified distribution partner and channel, subject to Governor oversight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleReference: reqStr(),
    deliveryChannel: reqStr(),
    deliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTitleVerification = defineCreateObjectAction({
  objectType: objTitleRegistry,
  apiName: "register-title-verification",
  displayName: "Register Title Verification",
  description: "Registers or verifies a title in the authoritative store, enabling the Governor's HARD title-verification check for downstream operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleName: reqStr(),
    productionYear: reqInt(),
    isRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernanceOversight,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Records the Governor's final decision (commit, hold, or escalate) on a proposal that has passed through the advise and govern phases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalReference: reqStr(),
    oversightPhase: reqStr(),
    advisorInput: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
