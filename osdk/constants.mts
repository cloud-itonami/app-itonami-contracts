export const REPO_FULL_NAME = "cloud-itonami/app-itonami-contracts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-contracts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.contractregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiContracts" as const;
export const ONTOLOGY_DISPLAY_NAME = "Contract Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Structured ontology for managing worldwide contract information including organizations, persons, commercial contracts, and social contracts as governed JSON-LD artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/contract-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Organization": "entityId",
  "Person": "entityId",
  "Contract": "entityId",
  "SocialContract": "entityId",
  "ContractClause": "entityId",
  "ContractValidation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-organization": {
    "objectType": "Organization",
    "primaryKey": "entityId"
  },
  "execute-contract": {
    "objectType": "Contract",
    "primaryKey": "entityId"
  },
  "validate-contract-artifact": {
    "objectType": "ContractValidation",
    "primaryKey": "entityId"
  },
  "ratify-social-contract": {
    "objectType": "SocialContract",
    "primaryKey": "entityId"
  },
  "extract-contract-clause": {
    "objectType": "ContractClause",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
