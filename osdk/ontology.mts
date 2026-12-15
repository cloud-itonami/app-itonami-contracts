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
  description: "Common governed interface for cloud-itonami/app-itonami-contracts under ADR-2608130100 and ADR-0093.",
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

export const objOrganization = defineObject({
  apiName: "Organization",
  displayName: "Organization",
  pluralDisplayName: "Organizations",
  description: "A legal entity such as a corporation, government body, or nonprofit that participates in contractual relationships.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    organizationType: str(),
    countryCode: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPerson = defineObject({
  apiName: "Person",
  displayName: "Person",
  pluralDisplayName: "Persons",
  description: "A natural person referenced in public contract data, with privacy protections applied.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    roleInContract: str(),
    isPublicRecord: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContract = defineObject({
  apiName: "Contract",
  displayName: "Contract",
  pluralDisplayName: "Contracts",
  description: "A commercial or governmental contract document linking parties and terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractTitle: str(),
    contractType: str(),
    executionDate: ts(),
    expiryDate: ts(),
    isEnforceable: bool(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialContract = defineObject({
  apiName: "SocialContract",
  displayName: "Social Contract",
  pluralDisplayName: "Social Contracts",
  description: "A foundational social agreement such as a constitution, international charter, or societal norm.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentType: str(),
    ratificationDate: ts(),
    isInForce: bool(),
    issuingBody: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractClause = defineObject({
  apiName: "ContractClause",
  displayName: "Contract Clause",
  pluralDisplayName: "Contract Clauses",
  description: "An individual clause or provision within a contract document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clauseNumber: str(),
    clauseText: str(),
    clauseCategory: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractValidation = defineObject({
  apiName: "ContractValidation",
  displayName: "Contract Validation",
  pluralDisplayName: "Contract Validations",
  description: "A validation record produced by the Kotoba corpus validator for a contract artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    validationTimestamp: ts(),
    isValid: bool(),
    errorCount: int(),
    warningCount: int(),
    validatorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContractPartiesOrganization = defineLink({
  apiName: "contractPartiesOrganization",
  one: {
    object: objContract,
    metadata: {
      apiName: "participatingOrganizations",
      displayName: "participatingOrganizations",
      pluralDisplayName: "participatingOrganizations",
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

export const linkContractPartiesPerson = defineLink({
  apiName: "contractPartiesPerson",
  one: {
    object: objContract,
    metadata: {
      apiName: "participatingPersons",
      displayName: "participatingPersons",
      pluralDisplayName: "participatingPersons",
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

export const linkContractContainsClause = defineLink({
  apiName: "contractContainsClause",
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

export const linkContractHasValidation = defineLink({
  apiName: "contractHasValidation",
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

export const actionRegisterOrganization = defineCreateObjectAction({
  objectType: objOrganization,
  apiName: "register-organization",
  displayName: "Register Organization",
  description: "Create or update an organization record in the contract registry with legal entity details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    organizationType: reqStr(),
    countryCode: reqStr(),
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
  description: "Record the execution of a contract by linking participating organizations and persons and setting the execution date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractTitle: reqStr(),
    contractType: reqStr(),
    executionDate: reqTs(),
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
  description: "Run the Kotoba corpus validator against a contract and produce a validation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    validationTimestamp: reqTs(),
    isValid: reqBool(),
    errorCount: reqInt(),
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
  description: "Record formal ratification of a social contract document by linking the ratifying organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentType: reqStr(),
    ratificationDate: reqTs(),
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
  description: "Extract an individual clause from a contract document and link it to the parent contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clauseNumber: reqStr(),
    clauseText: reqStr(),
    clauseCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
