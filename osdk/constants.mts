export const REPO_FULL_NAME = "cloud-itonami/app-itonami-contracts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-contracts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicontracts" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiContracts" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Contract Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for structuring, validating, and governing worldwide contract information as JSON-LD artifacts, covering organizations, persons, commercial contracts, social contracts, and" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiContractsToRepositoryAnchor",
    "fromObject": "Contract",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiContractsToCanonicalParent",
    "fromObject": "Contract",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-contracts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Contract": "entityId",
  "ContractClause": "entityId",
  "Organization": "entityId",
  "Person": "entityId",
  "SocialContract": "entityId",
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
  "extract-contract-clause": {
    "objectType": "ContractClause",
    "primaryKey": "entityId"
  },
  "ratify-social-contract": {
    "objectType": "SocialContract",
    "primaryKey": "entityId"
  },
  "validate-contract-artifact": {
    "objectType": "ContractValidation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
