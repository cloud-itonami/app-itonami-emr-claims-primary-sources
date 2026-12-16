import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySourceExcerpt {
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
    excerptId: {
      displayName: 'ExcerptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    excerptText: {
      displayName: 'ExcerptText';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pageReference: {
      displayName: 'PageReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedBy: {
      displayName: 'VerifiedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Mark a source excerpt as verified by a domain expert, recording the verifier identity, confidence score, and verification timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excerptId: ActionParam.PrimitiveType<'string'>;

    readonly excerptText: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pageReference: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedBy?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a source excerpt as verified by a domain expert, recording the verifier identity, confidence score, and verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySourceExcerpt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySourceExcerpt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a source excerpt as verified by a domain expert, recording the verifier identity, confidence score, and verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} excerptId
 * @param {ActionParam.PrimitiveType<"string">} excerptText
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pageReference
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationDate]
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [verifiedBy]
 */
export interface verifySourceExcerpt extends ActionDefinition<verifySourceExcerpt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourceExcerpt';
    description: 'Mark a source excerpt as verified by a domain expert, recording the verifier identity, confidence score, and verification timestamp.';
    displayName: 'Verify Source Excerpt';
    modifiedEntities: {
      SourceExcerpt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySourceExcerpt.ParamsDefinition;
    rid: 'ri.action.verify-source-excerpt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-source-excerpt';

    signatures: verifySourceExcerpt.Signatures;
  };
  apiName: 'verifySourceExcerpt';
  type: 'action';
  unsanitizedApiName: 'verify-source-excerpt';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySourceExcerpt: verifySourceExcerpt = {
  apiName: 'verifySourceExcerpt',
  type: 'action',
  unsanitizedApiName: 'verify-source-excerpt',
  osdkMetadata: $osdkMetadata,
};
