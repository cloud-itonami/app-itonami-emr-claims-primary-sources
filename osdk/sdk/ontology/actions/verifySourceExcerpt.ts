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
    extractionDate: {
      displayName: 'ExtractionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    languageCode: {
      displayName: 'LanguageCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePageOrSection: {
      displayName: 'SourcePageOrSection';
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
   * Marks a source excerpt as verified by a domain expert, confirming its accuracy against the original document.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excerptText: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly languageCode: ActionParam.PrimitiveType<'string'>;

    readonly sourcePageOrSection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a source excerpt as verified by a domain expert, confirming its accuracy against the original document.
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
 * Marks a source excerpt as verified by a domain expert, confirming its accuracy against the original document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} excerptText
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractionDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} languageCode
 * @param {ActionParam.PrimitiveType<"string">} sourcePageOrSection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySourceExcerpt extends ActionDefinition<verifySourceExcerpt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourceExcerpt';
    description: 'Marks a source excerpt as verified by a domain expert, confirming its accuracy against the original document.';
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
