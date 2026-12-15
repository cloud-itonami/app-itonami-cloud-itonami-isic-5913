export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5913" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-591-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.filmdistributionops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5913" as const;
export const ONTOLOGY_DISPLAY_NAME = "Film Distribution Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for motion-picture and television programme distribution back-office coordination, covering distribution records, release scheduling, rights concerns, delivery coordination, and governance ov" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/film-distribution-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DistributionRecord": "entityId",
  "ReleaseOperation": "entityId",
  "RightsConcern": "entityId",
  "DeliveryCoordination": "entityId",
  "GovernanceOversight": "entityId",
  "TitleRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-distribution-record": {
    "objectType": "DistributionRecord",
    "primaryKey": "entityId"
  },
  "schedule-release-operation": {
    "objectType": "ReleaseOperation",
    "primaryKey": "entityId"
  },
  "flag-rights-concern": {
    "objectType": "RightsConcern",
    "primaryKey": "entityId"
  },
  "coordinate-delivery": {
    "objectType": "DeliveryCoordination",
    "primaryKey": "entityId"
  },
  "register-title-verification": {
    "objectType": "TitleRegistry",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernanceOversight",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
