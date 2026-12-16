export const REPO_FULL_NAME = "cloud-itonami/app-itonami-watatsuna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-watatsuna-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watatsunacablenetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWatatsuna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watatsuna Submarine Cable Network Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for mapping the global submarine cable network — systems, landing stations, segments, fault bulletins, chokepoint assessments, and resilience plans — to surface fragility and concentration ri" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "watatsunaCableNetworkToRepositoryAnchor",
    "fromObject": "CableSystem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "watatsunaCableNetworkToCanonicalParent",
    "fromObject": "CableSystem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/watatsuna-cable-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CableSystem": "entityId",
  "LandingStation": "entityId",
  "CableSegment": "entityId",
  "FaultBulletin": "entityId",
  "ChokepointAssessment": "entityId",
  "ResiliencePlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cable-system": {
    "objectType": "CableSystem",
    "primaryKey": "entityId"
  },
  "flag-segment-fault": {
    "objectType": "FaultBulletin",
    "primaryKey": "entityId"
  },
  "compute-chokepoint-fragility": {
    "objectType": "ChokepointAssessment",
    "primaryKey": "entityId"
  },
  "draft-resilience-plan": {
    "objectType": "ResiliencePlan",
    "primaryKey": "entityId"
  },
  "approve-resilience-plan": {
    "objectType": "ResiliencePlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
