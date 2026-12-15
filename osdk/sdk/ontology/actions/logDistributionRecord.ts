import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDistributionRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionFormat: {
      displayName: 'DistributionFormat';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logTimestamp: {
      displayName: 'LogTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    territoryCode: {
      displayName: 'TerritoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titleReference: {
      displayName: 'TitleReference';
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
   * Creates a new distribution record for a verified title, proposing the activity for Governor review. Only permitted in Phase 1+ with approval gating.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionFormat: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly territoryCode: ActionParam.PrimitiveType<'string'>;

    readonly titleReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new distribution record for a verified title, proposing the activity for Governor review. Only permitted in Phase 1+ with approval gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDistributionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDistributionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new distribution record for a verified title, proposing the activity for Governor review. Only permitted in Phase 1+ with approval gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} distributionFormat
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [logTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} territoryCode
 * @param {ActionParam.PrimitiveType<"string">} titleReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logDistributionRecord extends ActionDefinition<logDistributionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDistributionRecord';
    description: 'Creates a new distribution record for a verified title, proposing the activity for Governor review. Only permitted in Phase 1+ with approval gating.';
    displayName: 'Log Distribution Record';
    modifiedEntities: {
      DistributionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logDistributionRecord.ParamsDefinition;
    rid: 'ri.action.log-distribution-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-distribution-record';

    signatures: logDistributionRecord.Signatures;
  };
  apiName: 'logDistributionRecord';
  type: 'action';
  unsanitizedApiName: 'log-distribution-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDistributionRecord: logDistributionRecord = {
  apiName: 'logDistributionRecord',
  type: 'action',
  unsanitizedApiName: 'log-distribution-record',
  osdkMetadata: $osdkMetadata,
};
