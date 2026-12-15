import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCarrierApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    carrierCode: {
      displayName: 'CarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    carrierName: {
      displayName: 'CarrierName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operationalRegion: {
      displayName: 'OperationalRegion';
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
   * Grant or revoke carrier approval status for a carrier profile.
   */
  export interface Params {
    readonly approvalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly carrierCode: ActionParam.PrimitiveType<'string'>;

    readonly carrierName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly operationalRegion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant or revoke carrier approval status for a carrier profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCarrierApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCarrierApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grant or revoke carrier approval status for a carrier profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalDate]
 * @param {ActionParam.PrimitiveType<"string">} carrierCode
 * @param {ActionParam.PrimitiveType<"string">} carrierName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"string">} [operationalRegion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCarrierApproval extends ActionDefinition<registerCarrierApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCarrierApproval';
    description: 'Grant or revoke carrier approval status for a carrier profile.';
    displayName: 'Register Carrier Approval';
    modifiedEntities: {
      CarrierProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCarrierApproval.ParamsDefinition;
    rid: 'ri.action.register-carrier-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-carrier-approval';

    signatures: registerCarrierApproval.Signatures;
  };
  apiName: 'registerCarrierApproval';
  type: 'action';
  unsanitizedApiName: 'register-carrier-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCarrierApproval: registerCarrierApproval = {
  apiName: 'registerCarrierApproval',
  type: 'action',
  unsanitizedApiName: 'register-carrier-approval',
  osdkMetadata: $osdkMetadata,
};
