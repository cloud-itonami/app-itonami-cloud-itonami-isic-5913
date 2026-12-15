import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTitleVerification {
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
    isRegistered: {
      displayName: 'IsRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    productionYear: {
      displayName: 'ProductionYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rightsHolderIdentifier: {
      displayName: 'RightsHolderIdentifier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    titleName: {
      displayName: 'TitleName';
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
   * Registers or verifies a title in the authoritative store, enabling the Governor's HARD title-verification check for downstream operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegistered: ActionParam.PrimitiveType<'boolean'>;

    readonly productionYear: ActionParam.PrimitiveType<'integer'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rightsHolderIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly titleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or verifies a title in the authoritative store, enabling the Governor's HARD title-verification check for downstream operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTitleVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTitleVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or verifies a title in the authoritative store, enabling the Governor's HARD title-verification check for downstream operations.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isRegistered
 * @param {ActionParam.PrimitiveType<"integer">} productionYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} [rightsHolderIdentifier]
 * @param {ActionParam.PrimitiveType<"string">} titleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTitleVerification extends ActionDefinition<registerTitleVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTitleVerification';
    description: "Registers or verifies a title in the authoritative store, enabling the Governor's HARD title-verification check for downstream operations.";
    displayName: 'Register Title Verification';
    modifiedEntities: {
      TitleRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTitleVerification.ParamsDefinition;
    rid: 'ri.action.register-title-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-title-verification';

    signatures: registerTitleVerification.Signatures;
  };
  apiName: 'registerTitleVerification';
  type: 'action';
  unsanitizedApiName: 'register-title-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTitleVerification: registerTitleVerification = {
  apiName: 'registerTitleVerification',
  type: 'action',
  unsanitizedApiName: 'register-title-verification',
  osdkMetadata: $osdkMetadata,
};
