import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractIdentifierSpecification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkDigitAlgorithm: {
      displayName: 'CheckDigitAlgorithm';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkDigitPosition: {
      displayName: 'CheckDigitPosition';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    identifierName: {
      displayName: 'IdentifierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    identifierRomaji: {
      displayName: 'IdentifierRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    specificationId: {
      displayName: 'SpecificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDigitCount: {
      displayName: 'TotalDigitCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Extract a new identifier specification from verified source excerpts, defining digit widths, check-digit algorithms, and category codes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkDigitAlgorithm?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkDigitPosition?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifierName: ActionParam.PrimitiveType<'string'>;

    readonly identifierRomaji: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specificationId: ActionParam.PrimitiveType<'string'>;

    readonly totalDigitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extract a new identifier specification from verified source excerpts, defining digit widths, check-digit algorithms, and category codes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractIdentifierSpecification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractIdentifierSpecification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extract a new identifier specification from verified source excerpts, defining digit widths, check-digit algorithms, and category codes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [checkDigitAlgorithm]
 * @param {ActionParam.PrimitiveType<"integer">} [checkDigitPosition]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} identifierName
 * @param {ActionParam.PrimitiveType<"string">} identifierRomaji
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} specificationId
 * @param {ActionParam.PrimitiveType<"integer">} [totalDigitCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractIdentifierSpecification extends ActionDefinition<extractIdentifierSpecification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractIdentifierSpecification';
    description: 'Extract a new identifier specification from verified source excerpts, defining digit widths, check-digit algorithms, and category codes.';
    displayName: 'Extract Identifier Specification';
    modifiedEntities: {
      IdentifierSpecification: {
        created: true;
        modified: false;
      };
    };
    parameters: extractIdentifierSpecification.ParamsDefinition;
    rid: 'ri.action.extract-identifier-specification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-identifier-specification';

    signatures: extractIdentifierSpecification.Signatures;
  };
  apiName: 'extractIdentifierSpecification';
  type: 'action';
  unsanitizedApiName: 'extract-identifier-specification';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractIdentifierSpecification: extractIdentifierSpecification = {
  apiName: 'extractIdentifierSpecification',
  type: 'action',
  unsanitizedApiName: 'extract-identifier-specification',
  osdkMetadata: $osdkMetadata,
};
