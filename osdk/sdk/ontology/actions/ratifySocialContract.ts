import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifySocialContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentTitle: {
      displayName: 'DocumentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingBody: {
      displayName: 'IssuingBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ratificationDate: {
      displayName: 'RatificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record formal ratification of a social contract document by linking the ratifying organization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentTitle: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly ratificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record formal ratification of a social contract document by linking the ratifying organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifySocialContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifySocialContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record formal ratification of a social contract document by linking the ratifying organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentTitle
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"string">} [issuingBody]
 * @param {ActionParam.PrimitiveType<"timestamp">} ratificationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifySocialContract extends ActionDefinition<ratifySocialContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifySocialContract';
    description: 'Record formal ratification of a social contract document by linking the ratifying organization.';
    displayName: 'Ratify Social Contract';
    modifiedEntities: {
      SocialContract: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifySocialContract.ParamsDefinition;
    rid: 'ri.action.ratify-social-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-social-contract';

    signatures: ratifySocialContract.Signatures;
  };
  apiName: 'ratifySocialContract';
  type: 'action';
  unsanitizedApiName: 'ratify-social-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifySocialContract: ratifySocialContract = {
  apiName: 'ratifySocialContract',
  type: 'action',
  unsanitizedApiName: 'ratify-social-contract',
  osdkMetadata: $osdkMetadata,
};
