import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateSoilRegenerationReport {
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
    erosionRiskLevel: {
      displayName: 'ErosionRiskLevel';
      multiplicity: false;
      nullable: true;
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
    isAuditComplete: {
      displayName: 'IsAuditComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    microbialActivityScore: {
      displayName: 'MicrobialActivityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    nutrientRecoveryIndex: {
      displayName: 'NutrientRecoveryIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportId: {
      displayName: 'ReportId';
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
   * Produces a soil regeneration audit report for a field cell, measuring nutrient recovery and microbial activity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly erosionRiskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuditComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly microbialActivityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly nutrientRecoveryIndex: ActionParam.PrimitiveType<'double'>;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a soil regeneration audit report for a field cell, measuring nutrient recovery and microbial activity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateSoilRegenerationReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateSoilRegenerationReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a soil regeneration audit report for a field cell, measuring nutrient recovery and microbial activity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [erosionRiskLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditComplete]
 * @param {ActionParam.PrimitiveType<"double">} [microbialActivityScore]
 * @param {ActionParam.PrimitiveType<"double">} nutrientRecoveryIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateSoilRegenerationReport extends ActionDefinition<generateSoilRegenerationReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateSoilRegenerationReport';
    description: 'Produces a soil regeneration audit report for a field cell, measuring nutrient recovery and microbial activity.';
    displayName: 'Generate Soil Regeneration Report';
    modifiedEntities: {
      SoilRegenerationReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateSoilRegenerationReport.ParamsDefinition;
    rid: 'ri.action.generate-soil-regeneration-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-soil-regeneration-report';

    signatures: generateSoilRegenerationReport.Signatures;
  };
  apiName: 'generateSoilRegenerationReport';
  type: 'action';
  unsanitizedApiName: 'generate-soil-regeneration-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateSoilRegenerationReport: generateSoilRegenerationReport = {
  apiName: 'generateSoilRegenerationReport',
  type: 'action',
  unsanitizedApiName: 'generate-soil-regeneration-report',
  osdkMetadata: $osdkMetadata,
};
