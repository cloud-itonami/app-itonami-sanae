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
    isRegenerationConfirmed: {
      displayName: 'IsRegenerationConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nutrientIndex: {
      displayName: 'NutrientIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    organicMatterPercent: {
      displayName: 'OrganicMatterPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Generates a soil regeneration audit report capturing pH, organic matter, and nutrient index metrics.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegenerationConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nutrientIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly organicMatterPercent: ActionParam.PrimitiveType<'double'>;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a soil regeneration audit report capturing pH, organic matter, and nutrient index metrics.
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
 * Generates a soil regeneration audit report capturing pH, organic matter, and nutrient index metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegenerationConfirmed]
 * @param {ActionParam.PrimitiveType<"integer">} [nutrientIndex]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} organicMatterPercent
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateSoilRegenerationReport extends ActionDefinition<generateSoilRegenerationReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateSoilRegenerationReport';
    description: 'Generates a soil regeneration audit report capturing pH, organic matter, and nutrient index metrics.';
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
