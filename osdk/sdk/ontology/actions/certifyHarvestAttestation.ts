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
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    grainQualityGrade: {
      displayName: 'GrainQualityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    harvestTimestamp: {
      displayName: 'HarvestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isCertified: {
      displayName: 'IsCertified';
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
    yieldTonnesPerHectare: {
      displayName: 'YieldTonnesPerHectare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Certifies a harvest attestation by validating yield metrics and assigning a grain quality grade.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grainQualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly harvestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldTonnesPerHectare: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies a harvest attestation by validating yield metrics and assigning a grain quality grade.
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
 * Certifies a harvest attestation by validating yield metrics and assigning a grain quality grade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [grainQualityGrade]
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldTonnesPerHectare
 */
export interface certifyHarvestAttestation extends ActionDefinition<certifyHarvestAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyHarvestAttestation';
    description: 'Certifies a harvest attestation by validating yield metrics and assigning a grain quality grade.';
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
