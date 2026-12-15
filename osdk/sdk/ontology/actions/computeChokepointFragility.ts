import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeChokepointFragility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    cableCount: {
      displayName: 'CableCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    chokepointName: {
      displayName: 'ChokepointName';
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
    fragilityScore: {
      displayName: 'FragilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCapacityGbps: {
      displayName: 'TotalCapacityGbps';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Recompute the fragility score for a maritime chokepoint based on current cable concentration and fault history.
   */
  export interface Params {
    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly cableCount: ActionParam.PrimitiveType<'integer'>;

    readonly chokepointName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fragilityScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalCapacityGbps?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the fragility score for a maritime chokepoint based on current cable concentration and fault history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeChokepointFragility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeChokepointFragility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the fragility score for a maritime chokepoint based on current cable concentration and fault history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} cableCount
 * @param {ActionParam.PrimitiveType<"string">} chokepointName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fragilityScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [totalCapacityGbps]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeChokepointFragility extends ActionDefinition<computeChokepointFragility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeChokepointFragility';
    description: 'Recompute the fragility score for a maritime chokepoint based on current cable concentration and fault history.';
    displayName: 'Compute Chokepoint Fragility';
    modifiedEntities: {
      ChokepointAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: computeChokepointFragility.ParamsDefinition;
    rid: 'ri.action.compute-chokepoint-fragility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-chokepoint-fragility';

    signatures: computeChokepointFragility.Signatures;
  };
  apiName: 'computeChokepointFragility';
  type: 'action';
  unsanitizedApiName: 'compute-chokepoint-fragility';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeChokepointFragility: computeChokepointFragility = {
  apiName: 'computeChokepointFragility',
  type: 'action',
  unsanitizedApiName: 'compute-chokepoint-fragility',
  osdkMetadata: $osdkMetadata,
};
