import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyHarvestAttestation {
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    harvestId: {
      displayName: 'HarvestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    storageLocation: {
      displayName: 'StorageLocation';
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
    yieldTonsPerHectare: {
      displayName: 'YieldTonsPerHectare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates and cryptographically verifies a harvest attestation for a completed harvest operation in a field cell.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly harvestId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly storageLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldTonsPerHectare: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and cryptographically verifies a harvest attestation for a completed harvest operation in a field cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyHarvestAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyHarvestAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and cryptographically verifies a harvest attestation for a completed harvest operation in a field cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} harvestId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"string">} [storageLocation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldTonsPerHectare
 */
export interface certifyHarvestAttestation extends ActionDefinition<certifyHarvestAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyHarvestAttestation';
    description: 'Creates and cryptographically verifies a harvest attestation for a completed harvest operation in a field cell.';
    displayName: 'Certify Harvest Attestation';
    modifiedEntities: {
      HarvestAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyHarvestAttestation.ParamsDefinition;
    rid: 'ri.action.certify-harvest-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-harvest-attestation';

    signatures: certifyHarvestAttestation.Signatures;
  };
  apiName: 'certifyHarvestAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-harvest-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyHarvestAttestation: certifyHarvestAttestation = {
  apiName: 'certifyHarvestAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-harvest-attestation',
  osdkMetadata: $osdkMetadata,
};
