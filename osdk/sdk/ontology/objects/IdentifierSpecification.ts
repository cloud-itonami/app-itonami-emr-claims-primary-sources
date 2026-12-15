import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrimarySourceDocument } from './PrimarySourceDocument.js';
import type { CheckDigitRule } from './CheckDigitRule.js';
import type { ImplementationReference } from './ImplementationReference.js';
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
    | 'categoryCodeRange'
    | 'checkDigitAlgorithm'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeprecated'
    | 'specificationName'
    | 'totalDigitCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly checkDigitRules: CheckDigitRule.ObjectSet;
    readonly implementation: $SingleLinkAccessor<ImplementationReference>;
    readonly sourceDocument: $SingleLinkAccessor<PrimarySourceDocument>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CategoryCodeRange'
     */
    readonly categoryCodeRange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckDigitAlgorithm'
     */
    readonly checkDigitAlgorithm: $PropType['string'] | undefined;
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
     *   display name: 'IsDeprecated'
     */
    readonly isDeprecated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecificationName'
     */
    readonly specificationName: $PropType['string'] | undefined;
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
    description: 'A specific identifier rule (e.g., insurance number, medical institution code) extracted or defined within a primary source document.';
    displayName: 'Identifier Specification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      checkDigitRules: $ObjectMetadata.Link<CheckDigitRule, true>;
      implementation: $ObjectMetadata.Link<ImplementationReference, false>;
      sourceDocument: $ObjectMetadata.Link<PrimarySourceDocument, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CategoryCodeRange'
       */
      categoryCodeRange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckDigitAlgorithm'
       */
      checkDigitAlgorithm: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDeprecated'
       */
      isDeprecated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecificationName'
       */
      specificationName: $PropertyDef<'string', 'nullable', 'single'>;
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
