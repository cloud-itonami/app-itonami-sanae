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
    coveragePercent: {
      displayName: 'CoveragePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    labourHoursSaved: {
      displayName: 'LabourHoursSaved';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    methodCode: {
      displayName: 'MethodCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passDate: {
      displayName: 'PassDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    passId: {
      displayName: 'PassId';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Records a herbicide-free weeding pass against a field cell, including coverage and labour-hours-saved metrics.
   */
  export interface Params {
    readonly coveragePercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly labourHoursSaved?: ActionParam.PrimitiveType<'double'> | null;

    readonly methodCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly passDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly passId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a herbicide-free weeding pass against a field cell, including coverage and labour-hours-saved metrics.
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
 * Records a herbicide-free weeding pass against a field cell, including coverage and labour-hours-saved metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coveragePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"double">} [labourHoursSaved]
 * @param {ActionParam.PrimitiveType<"string">} [methodCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} passDate
 * @param {ActionParam.PrimitiveType<"string">} passId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logWeedingPass extends ActionDefinition<logWeedingPass.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWeedingPass';
    description: 'Records a herbicide-free weeding pass against a field cell, including coverage and labour-hours-saved metrics.';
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
