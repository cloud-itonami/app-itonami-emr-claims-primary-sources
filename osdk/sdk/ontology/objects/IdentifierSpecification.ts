import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceExcerpt } from './SourceExcerpt.js';
import type { JurisdictionProfile } from './JurisdictionProfile.js';
import type { ImplementationReference } from './ImplementationReference.js';
import type { CheckDigitRule } from './CheckDigitRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IdentifierSpecification {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'checkDigitAlgorithm'
    | 'checkDigitPosition'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'identifierName'
    | 'identifierRomaji'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'specificationId'
    | 'totalDigitCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly specification: JurisdictionProfile.ObjectSet;
    readonly specifications: $SingleLinkAccessor<SourceExcerpt>;
    readonly specificationViaSpecificationContainsCheckDigitRule: CheckDigitRule.ObjectSet;
    readonly specificationViaSpecificationImplementedBy: ImplementationReference.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckDigitAlgorithm'
     */
    readonly checkDigitAlgorithm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckDigitPosition'
     */
    readonly checkDigitPosition: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentifierName'
     */
    readonly identifierName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentifierRomaji'
     */
    readonly identifierRomaji: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecificationId'
     */
    readonly specificationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalDigitCount'
     */
    readonly totalDigitCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IdentifierSpecification, IdentifierSpecification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentifierSpecification.Props = keyof IdentifierSpecification.Props,
  > = $Osdk.Instance<IdentifierSpecification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentifierSpecification.Props = keyof IdentifierSpecification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IdentifierSpecification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IdentifierSpecification';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IdentifierSpecification.ObjectSet;
    props: IdentifierSpecification.Props;
    linksType: IdentifierSpecification.Links;
    strictProps: IdentifierSpecification.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IdentifierSpecification';
    description: 'A structured specification for a specific identifier type (e.g., insurance number, medical institution code) including digit widths, category codes, and check-digit algorithms.';
    displayName: 'Identifier Specification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      specification: $ObjectMetadata.Link<JurisdictionProfile, true>;
      specifications: $ObjectMetadata.Link<SourceExcerpt, false>;
      specificationViaSpecificationContainsCheckDigitRule: $ObjectMetadata.Link<CheckDigitRule, true>;
      specificationViaSpecificationImplementedBy: $ObjectMetadata.Link<ImplementationReference, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckDigitAlgorithm'
       */
      checkDigitAlgorithm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckDigitPosition'
       */
      checkDigitPosition: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentifierName'
       */
      identifierName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentifierRomaji'
       */
      identifierRomaji: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecificationId'
       */
      specificationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDigitCount'
       */
      totalDigitCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IdentifierSpecification';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IdentifierSpecification = {
  type: 'object',
  apiName: 'IdentifierSpecification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IdentifierSpecification',
  },
} satisfies IdentifierSpecification & { internalDoNotUseMetadata: { rid: string } } as IdentifierSpecification;
