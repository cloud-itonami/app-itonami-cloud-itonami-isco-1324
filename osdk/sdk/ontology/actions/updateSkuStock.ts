import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSkuStock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedCarrierIds: {
      displayName: 'ApprovedCarrierIds';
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
    isHazardous: {
      displayName: 'IsHazardous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    onHandQuantity: {
      displayName: 'OnHandQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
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
   * Update the on-hand quantity for a SKU inventory record.
   */
  export interface Params {
    readonly approvedCarrierIds: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHazardous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly onHandQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the on-hand quantity for a SKU inventory record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSkuStock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSkuStock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the on-hand quantity for a SKU inventory record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvedCarrierIds
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardous]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} onHandQuantity
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSkuStock extends ActionDefinition<updateSkuStock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSkuStock';
    description: 'Update the on-hand quantity for a SKU inventory record.';
    displayName: 'Update SKU Stock';
    modifiedEntities: {
      SkuInventoryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSkuStock.ParamsDefinition;
    rid: 'ri.action.update-sku-stock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-sku-stock';

    signatures: updateSkuStock.Signatures;
  };
  apiName: 'updateSkuStock';
  type: 'action';
  unsanitizedApiName: 'update-sku-stock';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSkuStock: updateSkuStock = {
  apiName: 'updateSkuStock',
  type: 'action',
  unsanitizedApiName: 'update-sku-stock',
  osdkMetadata: $osdkMetadata,
};
