import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWeedingPass {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaCoveredHectares: {
      displayName: 'AreaCoveredHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passId: {
      displayName: 'PassId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passTimestamp: {
      displayName: 'PassTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    weedDensityAfter: {
      displayName: 'WeedDensityAfter';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    weedDensityBefore: {
      displayName: 'WeedDensityBefore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a herbicide-free weeding pass with before-and-after weed density measurements.
   */
  export interface Params {
    readonly areaCoveredHectares: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly passId: ActionParam.PrimitiveType<'string'>;

    readonly passTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weedDensityAfter?: ActionParam.PrimitiveType<'double'> | null;

    readonly weedDensityBefore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a herbicide-free weeding pass with before-and-after weed density measurements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWeedingPass.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWeedingPass.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a herbicide-free weeding pass with before-and-after weed density measurements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaCoveredHectares
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} passId
 * @param {ActionParam.PrimitiveType<"timestamp">} passTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weedDensityAfter]
 * @param {ActionParam.PrimitiveType<"double">} [weedDensityBefore]
 */
export interface logWeedingPass extends ActionDefinition<logWeedingPass.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWeedingPass';
    description: 'Records a herbicide-free weeding pass with before-and-after weed density measurements.';
    displayName: 'Log Weeding Pass';
    modifiedEntities: {
      WeedingPassRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logWeedingPass.ParamsDefinition;
    rid: 'ri.action.log-weeding-pass';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-weeding-pass';

    signatures: logWeedingPass.Signatures;
  };
  apiName: 'logWeedingPass';
  type: 'action';
  unsanitizedApiName: 'log-weeding-pass';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWeedingPass: logWeedingPass = {
  apiName: 'logWeedingPass',
  type: 'action',
  unsanitizedApiName: 'log-weeding-pass',
  osdkMetadata: $osdkMetadata,
};
