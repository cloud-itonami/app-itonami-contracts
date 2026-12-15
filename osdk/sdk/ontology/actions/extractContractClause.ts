import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractContractClause {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clauseCategory: {
      displayName: 'ClauseCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseNumber: {
      displayName: 'ClauseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseText: {
      displayName: 'ClauseText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Extract an individual clause from a contract document and link it to the parent contract.
   */
  export interface Params {
    readonly clauseCategory: ActionParam.PrimitiveType<'string'>;

    readonly clauseNumber: ActionParam.PrimitiveType<'string'>;

    readonly clauseText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extract an individual clause from a contract document and link it to the parent contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractContractClause.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractContractClause.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extract an individual clause from a contract document and link it to the parent contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clauseCategory
 * @param {ActionParam.PrimitiveType<"string">} clauseNumber
 * @param {ActionParam.PrimitiveType<"string">} clauseText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractContractClause extends ActionDefinition<extractContractClause.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractContractClause';
    description: 'Extract an individual clause from a contract document and link it to the parent contract.';
    displayName: 'Extract Contract Clause';
    modifiedEntities: {
      ContractClause: {
        created: true;
        modified: false;
      };
    };
    parameters: extractContractClause.ParamsDefinition;
    rid: 'ri.action.extract-contract-clause';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-contract-clause';

    signatures: extractContractClause.Signatures;
  };
  apiName: 'extractContractClause';
  type: 'action';
  unsanitizedApiName: 'extract-contract-clause';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractContractClause: extractContractClause = {
  apiName: 'extractContractClause',
  type: 'action',
  unsanitizedApiName: 'extract-contract-clause',
  osdkMetadata: $osdkMetadata,
};
