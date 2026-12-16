import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCableSystem = defineObject({
  apiName: "CableSystem",
  displayName: "Cable System",
  pluralDisplayName: "Cable Systems",
  description: "A submarine cable system comprising one or more segments connecting landing stations across oceanic routes.",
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
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    commissionDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCableSegment = defineObject({
  apiName: "CableSegment",
  displayName: "Cable Segment",
  pluralDisplayName: "Cable Segments",
  description: "An individual physical span of submarine cable between two landing stations or intermediate repeaters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentLengthKm: dbl(),
    fiberPairs: int(),
    installYear: int(),
    isSpared: bool(),
    lastSurveyDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaultBulletin = defineObject({
  apiName: "FaultBulletin",
  displayName: "Fault Bulletin",
  pluralDisplayName: "Fault Bulletins",
  description: "A reported fault or outage event on a cable segment, tracked from detection through repair.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultType: str(),
    detectedAt: ts(),
    estimatedRepairHours: int(),
    isResolved: bool(),
    severityLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepointAssessment = defineObject({
  apiName: "ChokepointAssessment",
  displayName: "Chokepoint Assessment",
  pluralDisplayName: "Chokepoint Assessments",
  description: "An analytical evaluation of a maritime chokepoint's fragility based on cable concentration and redundancy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    fragilityScore: dbl(),
    cableCount: int(),
    redundancyRatio: dbl(),
    assessmentDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResiliencePlan = defineObject({
  apiName: "ResiliencePlan",
  displayName: "Resilience Plan",
  pluralDisplayName: "Resilience Plans",
  description: "A proposed mitigation or hardening plan for a cable system or chokepoint to improve network survivability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    proposedMitigation: str(),
    estimatedCostUsd: dbl(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasCableSegment = defineLink({
  apiName: "hasCableSegment",
  one: {
    object: objCableSystem,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSegment,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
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
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandingStation,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportsFaultOnSegment = defineLink({
  apiName: "reportsFaultOnSegment",
  one: {
    object: objFaultBulletin,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSegment,
    metadata: {
      apiName: "parentRecordRef3",
      displayName: "parentRecordRef3",
      pluralDisplayName: "parentRecordRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatesChokepoint = defineLink({
  apiName: "evaluatesChokepoint",
  one: {
    object: objChokepointAssessment,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSystem,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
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
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepointAssessment,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "watatsunaCableNetworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "watatsunaCableNetworkGovernedRecords",
      displayName: "watatsunaCableNetworkGovernedRecords",
      pluralDisplayName: "watatsunaCableNetworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSystem,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "watatsunaCableNetworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "watatsunaCableNetworkDomainItems",
      displayName: "watatsunaCableNetworkDomainItems",
      pluralDisplayName: "watatsunaCableNetworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCableSystem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCableSystem = defineCreateObjectAction({
  objectType: objCableSystem,
  apiName: "register-cable-system",
  displayName: "Register Cable System",
  description: "Create a new cable system record with operator, capacity, and commissioning details.",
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
  description: "Record a newly detected fault on a cable segment with type, severity, and detection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultType: reqStr(),
    detectedAt: reqTs(),
    estimatedRepairHours: reqInt(),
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
  description: "Recalculate the fragility score for a chokepoint based on current cable concentration and redundancy data.",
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
  description: "Create a new draft resilience plan targeting a specific chokepoint assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    proposedMitigation: reqStr(),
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
  description: "Transition a draft resilience plan to approved status for execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    proposedMitigation: reqStr(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
