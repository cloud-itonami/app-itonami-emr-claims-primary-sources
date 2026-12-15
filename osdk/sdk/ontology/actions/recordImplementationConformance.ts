import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordImplementationConformance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conformanceStatus: {
      displayName: 'ConformanceStatus';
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
    implementationName: {
      displayName: 'ImplementationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryUrl: {
      displayName: 'RepositoryUrl';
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
   * Records or updates the conformance status of a downstream implementation against one or more identifier specifications.
   */
  export interface Params {
    readonly conformanceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly implementationName: ActionParam.PrimitiveType<'string'>;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records or updates the conformance status of a downstream implementation against one or more identifier specifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordImplementationConformance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordImplementationConformance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records or updates the conformance status of a downstream implementation against one or more identifier specifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [conformanceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} implementationName
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"string">} repositoryUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordImplementationConformance extends ActionDefinition<recordImplementationConformance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordImplementationConformance';
    description: 'Records or updates the conformance status of a downstream implementation against one or more identifier specifications.';
    displayName: 'Record Implementation Conformance';
    modifiedEntities: {
      ImplementationReference: {
        created: true;
        modified: false;
      };
    };
    parameters: recordImplementationConformance.ParamsDefinition;
    rid: 'ri.action.record-implementation-conformance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-implementation-conformance';

    signatures: recordImplementationConformance.Signatures;
  };
  apiName: 'recordImplementationConformance';
  type: 'action';
  unsanitizedApiName: 'record-implementation-conformance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordImplementationConformance: recordImplementationConformance = {
  apiName: 'recordImplementationConformance',
  type: 'action',
  unsanitizedApiName: 'record-implementation-conformance',
  osdkMetadata: $osdkMetadata,
};
