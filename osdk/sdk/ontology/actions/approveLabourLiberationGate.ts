import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveLabourLiberationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentApprovals: {
      displayName: 'CurrentApprovals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredApprovals: {
      displayName: 'RequiredApprovals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    satisfiedDate: {
      displayName: 'SatisfiedDate';
      multiplicity: false;
      nullable: true;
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
   * Records an approval against a labour liberation gate, incrementing the current approval count toward satisfaction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentApprovals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredApprovals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly satisfiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an approval against a labour liberation gate, incrementing the current approval count toward satisfaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveLabourLiberationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveLabourLiberationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an approval against a labour liberation gate, incrementing the current approval count toward satisfaction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [currentApprovals]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSatisfied
 * @param {ActionParam.PrimitiveType<"integer">} [requiredApprovals]
 * @param {ActionParam.PrimitiveType<"timestamp">} [satisfiedDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveLabourLiberationGate extends ActionDefinition<approveLabourLiberationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveLabourLiberationGate';
    description: 'Records an approval against a labour liberation gate, incrementing the current approval count toward satisfaction.';
    displayName: 'Approve Labour Liberation Gate';
    modifiedEntities: {
      LabourLiberationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveLabourLiberationGate.ParamsDefinition;
    rid: 'ri.action.approve-labour-liberation-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-labour-liberation-gate';

    signatures: approveLabourLiberationGate.Signatures;
  };
  apiName: 'approveLabourLiberationGate';
  type: 'action';
  unsanitizedApiName: 'approve-labour-liberation-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveLabourLiberationGate: approveLabourLiberationGate = {
  apiName: 'approveLabourLiberationGate',
  type: 'action',
  unsanitizedApiName: 'approve-labour-liberation-gate',
  osdkMetadata: $osdkMetadata,
};
