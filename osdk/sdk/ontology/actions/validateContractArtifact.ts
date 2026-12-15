import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateContractArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    errorCount: {
      displayName: 'ErrorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationTimestamp: {
      displayName: 'ValidationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validatorVersion: {
      displayName: 'ValidatorVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    warningCount: {
      displayName: 'WarningCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Run the Kotoba corpus validator against a contract and produce a validation record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly errorCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly validatorVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly warningCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the Kotoba corpus validator against a contract and produce a validation record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateContractArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateContractArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the Kotoba corpus validator against a contract and produce a validation record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} errorCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [validatorVersion]
 * @param {ActionParam.PrimitiveType<"integer">} [warningCount]
 */
export interface validateContractArtifact extends ActionDefinition<validateContractArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateContractArtifact';
    description: 'Run the Kotoba corpus validator against a contract and produce a validation record.';
    displayName: 'Validate Contract Artifact';
    modifiedEntities: {
      ContractValidation: {
        created: true;
        modified: false;
      };
    };
    parameters: validateContractArtifact.ParamsDefinition;
    rid: 'ri.action.validate-contract-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-contract-artifact';

    signatures: validateContractArtifact.Signatures;
  };
  apiName: 'validateContractArtifact';
  type: 'action';
  unsanitizedApiName: 'validate-contract-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateContractArtifact: validateContractArtifact = {
  apiName: 'validateContractArtifact',
  type: 'action',
  unsanitizedApiName: 'validate-contract-artifact',
  osdkMetadata: $osdkMetadata,
};
