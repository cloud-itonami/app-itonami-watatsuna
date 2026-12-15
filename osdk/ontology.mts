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
  description: "Common governed interface for cloud-itonami/app-itonami-watatsuna under ADR-2608130100 and ADR-0093.",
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

export const objCableSystem = defineObject({
  apiName: "CableSystem",
  displayName: "Cable System",
  pluralDisplayName: "Cable Systems",
  description: "A submarine cable system comprising one or more segments connecting landing stations across jurisdictions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    operatorEntity: str(),
    commissionYear: int(),
    designCapacityGbps: dbl(),
    isActive: bool(),
    lastSurveyTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandingStation = defineObject({
  apiName: "LandingStation",
  displayName: "Landing Station",
  pluralDisplayName: "Landing Stations",
  description: "A physical facility where a submarine cable terminates and connects to terrestrial infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationName: str(),
    countryCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    isRedundant: bool(),
    commissionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCableSegment = defineObject({
  apiName: "CableSegment",
  displayName: "Cable Segment",
  pluralDisplayName: "Cable Segments",
  description: "A single physical span of submarine fiber between two landing stations within a cable system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentLengthKm: dbl(),
    fiberPairs: int(),
    repairCount: int(),
    isChokepoint: bool(),
    lastRepairTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaultBulletin = defineObject({
  apiName: "FaultBulletin",
  displayName: "Fault Bulletin",
  pluralDisplayName: "Fault Bulletins",
  description: "An observed or reported fault event on a submarine cable segment, including severity and estimated restoration time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultType: str(),
    severityLevel: int(),
    estimatedRestorationDays: int(),
    isConfirmed: bool(),
    reportedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepointAssessment = defineObject({
  apiName: "ChokepointAssessment",
  displayName: "Chokepoint Assessment",
  pluralDisplayName: "Chokepoint Assessments",
  description: "An analytical assessment of a maritime chokepoint's fragility based on cable concentration, fault history, and geopolitical exposure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    fragilityScore: dbl(),
    cableCount: int(),
    totalCapacityGbps: dbl(),
    assessmentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResiliencePlan = defineObject({
  apiName: "ResiliencePlan",
  displayName: "Resilience Plan",
  pluralDisplayName: "Resilience Plans",
  description: "A proposed plan to improve network robustness — adding diverse routes, pre-staging repair ships, or accelerating restoration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    targetChokepoint: str(),
    estimatedCostUsd: dbl(),
    isApproved: bool(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasCableSegment = defineLink({
  apiName: "hasCableSegment",
  one: {
    object: objCableSystem,
    metadata: {
      apiName: "childSegments",
      displayName: "childSegments",
      pluralDisplayName: "childSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSegment,
    metadata: {
      apiName: "parentSystem",
      displayName: "parentSystem",
      pluralDisplayName: "parentSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerminatesAtStation = defineLink({
  apiName: "terminatesAtStation",
  one: {
    object: objCableSegment,
    metadata: {
      apiName: "childStations",
      displayName: "childStations",
      pluralDisplayName: "childStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandingStation,
    metadata: {
      apiName: "parentSegment",
      displayName: "parentSegment",
      pluralDisplayName: "parentSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportsFaultOn = defineLink({
  apiName: "reportsFaultOn",
  one: {
    object: objFaultBulletin,
    metadata: {
      apiName: "childFaults",
      displayName: "childFaults",
      pluralDisplayName: "childFaults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSegment,
    metadata: {
      apiName: "parentSegment",
      displayName: "parentSegment",
      pluralDisplayName: "parentSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessesChokepoint = defineLink({
  apiName: "assessesChokepoint",
  one: {
    object: objChokepointAssessment,
    metadata: {
      apiName: "childAssessments",
      displayName: "childAssessments",
      pluralDisplayName: "childAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSystem,
    metadata: {
      apiName: "parentSystem",
      displayName: "parentSystem",
      pluralDisplayName: "parentSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAddressesChokepoint = defineLink({
  apiName: "addressesChokepoint",
  one: {
    object: objResiliencePlan,
    metadata: {
      apiName: "childPlans",
      displayName: "childPlans",
      pluralDisplayName: "childPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepointAssessment,
    metadata: {
      apiName: "parentAssessment",
      displayName: "parentAssessment",
      pluralDisplayName: "parentAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCableSystem = defineCreateObjectAction({
  objectType: objCableSystem,
  apiName: "register-cable-system",
  displayName: "Register Cable System",
  description: "Create a new cable system record from ingested Telegeography or consortium data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    systemName: reqStr(),
    operatorEntity: reqStr(),
    commissionYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSegmentFault = defineCreateObjectAction({
  objectType: objFaultBulletin,
  apiName: "flag-segment-fault",
  displayName: "Flag Segment Fault",
  description: "Record a new fault bulletin against a cable segment based on observed or reported outage data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultType: reqStr(),
    severityLevel: reqInt(),
    estimatedRestorationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeChokepointFragility = defineCreateObjectAction({
  objectType: objChokepointAssessment,
  apiName: "compute-chokepoint-fragility",
  displayName: "Compute Chokepoint Fragility",
  description: "Recompute the fragility score for a maritime chokepoint based on current cable concentration and fault history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokepointName: reqStr(),
    fragilityScore: reqDbl(),
    cableCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftResiliencePlan = defineCreateObjectAction({
  objectType: objResiliencePlan,
  apiName: "draft-resilience-plan",
  displayName: "Draft Resilience Plan",
  description: "Generate a proposed resilience plan targeting a specific chokepoint assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    targetChokepoint: reqStr(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveResiliencePlan = defineCreateObjectAction({
  objectType: objResiliencePlan,
  apiName: "approve-resilience-plan",
  displayName: "Approve Resilience Plan",
  description: "Mark a resilience plan as approved for execution by the watatsumi actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    targetChokepoint: reqStr(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
