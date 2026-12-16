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

export const objContract = defineObject({
  apiName: "Contract",
  displayName: "Contract",
  pluralDisplayName: "Contracts",
  description: "A commercial, employment, or government procurement contract represented as a governed JSON-LD artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractTitle: str(),
    contractType: str(),
    effectiveDate: ts(),
    totalValue: dbl(),
    clauseCount: int(),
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

export const objContractClause = defineObject({
  apiName: "ContractClause",
  displayName: "Contract Clause",
  pluralDisplayName: "Contract Clauses",
  description: "An individual clause extracted from a contract artifact, carrying its own validation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clauseText: str(),
    clauseNumber: int(),
    isMandatory: bool(),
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

export const objOrganization = defineObject({
  apiName: "Organization",
  displayName: "Organization",
  pluralDisplayName: "Organizations",
  description: "A registered entity such as a corporation, government body, or non-profit organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    organizationType: str(),
    registrationDate: ts(),
    isVerified: bool(),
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

export const objPerson = defineObject({
  apiName: "Person",
  displayName: "Person",
  pluralDisplayName: "Persons",
  description: "A natural person represented using only publicly available data, with privacy protections enforced.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personName: str(),
    roleInContract: str(),
    isPublicRecord: bool(),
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

export const objSocialContract = defineObject({
  apiName: "SocialContract",
  displayName: "Social Contract",
  pluralDisplayName: "Social Contracts",
  description: "A foundational social agreement such as a constitution, international treaty, or societal norm.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractTitle: str(),
    ratificationDate: ts(),
    isRatified: bool(),
    signatoryCount: int(),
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

export const objContractValidation = defineObject({
  apiName: "ContractValidation",
  displayName: "Contract Validation",
  pluralDisplayName: "Contract Validations",
  description: "A validation record capturing the outcome of a Kotoba S-form validation run against a contract artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    validationStatus: str(),
    validationTimestamp: ts(),
    isEgressPermitted: bool(),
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

export const linkContractHasClause = defineLink({
  apiName: "contractHasClause",
  one: {
    object: objContract,
    metadata: {
      apiName: "clauses",
      displayName: "clauses",
      pluralDisplayName: "clauses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractClause,
    metadata: {
      apiName: "parentContract",
      displayName: "parentContract",
      pluralDisplayName: "parentContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractInvolvesOrganization = defineLink({
  apiName: "contractInvolvesOrganization",
  one: {
    object: objContract,
    metadata: {
      apiName: "involvedOrganizations",
      displayName: "involvedOrganizations",
      pluralDisplayName: "involvedOrganizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganization,
    metadata: {
      apiName: "relatedContracts",
      displayName: "relatedContracts",
      pluralDisplayName: "relatedContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractInvolvesPerson = defineLink({
  apiName: "contractInvolvesPerson",
  one: {
    object: objContract,
    metadata: {
      apiName: "involvedPersons",
      displayName: "involvedPersons",
      pluralDisplayName: "involvedPersons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPerson,
    metadata: {
      apiName: "relatedContracts",
      displayName: "relatedContracts",
      pluralDisplayName: "relatedContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialContractRatifiedByOrganization = defineLink({
  apiName: "socialContractRatifiedByOrganization",
  one: {
    object: objSocialContract,
    metadata: {
      apiName: "ratifyingOrganizations",
      displayName: "ratifyingOrganizations",
      pluralDisplayName: "ratifyingOrganizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganization,
    metadata: {
      apiName: "ratifiedSocialContracts",
      displayName: "ratifiedSocialContracts",
      pluralDisplayName: "ratifiedSocialContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractValidatedBy = defineLink({
  apiName: "contractValidatedBy",
  one: {
    object: objContract,
    metadata: {
      apiName: "validationRecords",
      displayName: "validationRecords",
      pluralDisplayName: "validationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractValidation,
    metadata: {
      apiName: "validatedContract",
      displayName: "validatedContract",
      pluralDisplayName: "validatedContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiContractsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiContractsGovernedRecords",
      displayName: "itonamiContractsGovernedRecords",
      pluralDisplayName: "itonamiContractsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContract,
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
  apiName: "itonamiContractsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiContractsDomainItems",
      displayName: "itonamiContractsDomainItems",
      pluralDisplayName: "itonamiContractsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContract,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterOrganization = defineCreateObjectAction({
  objectType: objOrganization,
  apiName: "register-organization",
  displayName: "Register Organization",
  description: "Registers a new organization entity into the ontology with identity verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    organizationType: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteContract = defineCreateObjectAction({
  objectType: objContract,
  apiName: "execute-contract",
  displayName: "Execute Contract",
  description: "Transitions a contract artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE mode, gated by the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractTitle: reqStr(),
    contractType: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractContractClause = defineCreateObjectAction({
  objectType: objContractClause,
  apiName: "extract-contract-clause",
  displayName: "Extract Contract Clause",
  description: "Extracts an individual clause from a parent contract and links it to the contract ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clauseText: reqStr(),
    clauseNumber: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRatifySocialContract = defineCreateObjectAction({
  objectType: objSocialContract,
  apiName: "ratify-social-contract",
  displayName: "Ratify Social Contract",
  description: "Marks a social contract as formally ratified and records the ratification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractTitle: reqStr(),
    ratificationDate: reqTs(),
    isRatified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateContractArtifact = defineCreateObjectAction({
  objectType: objContractValidation,
  apiName: "validate-contract-artifact",
  displayName: "Validate Contract Artifact",
  description: "Runs a Kotoba S-form validation against a contract artifact and produces a validation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    validationStatus: reqStr(),
    validationTimestamp: reqTs(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
