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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    implementationId: {
      displayName: 'ImplementationId';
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
    lastConformanceCheck: {
      displayName: 'LastConformanceCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    repositoryUrl: {
      displayName: 'RepositoryUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCoveragePercent: {
      displayName: 'TestCoveragePercent';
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
   * Record the conformance status of a downstream implementation against identifier specifications, including test coverage metrics.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conformanceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly implementationId: ActionParam.PrimitiveType<'string'>;

    readonly implementationName: ActionParam.PrimitiveType<'string'>;

    readonly lastConformanceCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryUrl: ActionParam.PrimitiveType<'string'>;

    readonly testCoveragePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the conformance status of a downstream implementation against identifier specifications, including test coverage metrics.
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
 * Record the conformance status of a downstream implementation against identifier specifications, including test coverage metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [conformanceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} implementationId
 * @param {ActionParam.PrimitiveType<"string">} implementationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConformanceCheck]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} repositoryUrl
 * @param {ActionParam.PrimitiveType<"double">} [testCoveragePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordImplementationConformance extends ActionDefinition<recordImplementationConformance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordImplementationConformance';
    description: 'Record the conformance status of a downstream implementation against identifier specifications, including test coverage metrics.';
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
