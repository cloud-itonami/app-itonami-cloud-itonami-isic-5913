import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReleaseOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    releaseWindow: {
      displayName: 'ReleaseWindow';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledReleaseDate: {
      displayName: 'ScheduledReleaseDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Proposes a new release operation for a title, specifying the scheduled date and distribution window. Subject to Governor title-verification and propose-effect checks.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly releaseWindow: ActionParam.PrimitiveType<'string'>;

    readonly scheduledReleaseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly titleReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a new release operation for a title, specifying the scheduled date and distribution window. Subject to Governor title-verification and propose-effect checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReleaseOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReleaseOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a new release operation for a title, specifying the scheduled date and distribution window. Subject to Governor title-verification and propose-effect checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} releaseWindow
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledReleaseDate
 * @param {ActionParam.PrimitiveType<"string">} titleReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReleaseOperation extends ActionDefinition<scheduleReleaseOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReleaseOperation';
    description: 'Proposes a new release operation for a title, specifying the scheduled date and distribution window. Subject to Governor title-verification and propose-effect checks.';
    displayName: 'Schedule Release Operation';
    modifiedEntities: {
      ReleaseOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReleaseOperation.ParamsDefinition;
    rid: 'ri.action.schedule-release-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-release-operation';

    signatures: scheduleReleaseOperation.Signatures;
  };
  apiName: 'scheduleReleaseOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-release-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReleaseOperation: scheduleReleaseOperation = {
  apiName: 'scheduleReleaseOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-release-operation',
  osdkMetadata: $osdkMetadata,
};
