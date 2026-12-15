export const REPO_FULL_NAME = "cloud-itonami/app-itonami-watatsuna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-watatsuna-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watatsunasubmarinecablenetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWatatsuna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watatsuna Submarine-Cable Network Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for mapping the global submarine-cable network — systems, landing stations, segments, and fault bulletins — to surface chokepoints and fragility for resilience planning." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/watatsuna-submarine-cable-network-osdk/1" as const;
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
