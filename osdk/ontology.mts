import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPrimarySourceDocument = defineObject({
  apiName: "PrimarySourceDocument",
  displayName: "Primary Source Document",
  pluralDisplayName: "Primary Source Documents",
  description: "An authoritative government-published document (PDF or text excerpt) that defines identifier rules for EMR/claims codes, such as MHLW notifications or EU EHDS articles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentId: str(),
    issuingAuthority: str(),
    jurisdictionCode: str(),
    publicationDate: ts(),
    documentType: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierSpecification = defineObject({
  apiName: "IdentifierSpecification",
  displayName: "Identifier Specification",
  pluralDisplayName: "Identifier Specifications",
  description: "A structured specification for a specific identifier type (e.g., insurance number, medical institution code) including digit widths, category codes, and check-digit algorithms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specificationId: str(),
    identifierName: str(),
    identifierRomaji: str(),
    totalDigitCount: int(),
    checkDigitPosition: int(),
    checkDigitAlgorithm: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceExcerpt = defineObject({
  apiName: "SourceExcerpt",
  displayName: "Source Excerpt",
  pluralDisplayName: "Source Excerpts",
  description: "A verified excerpt from a primary source document that maps to a specific identifier specification, serving as the ground-truth reference for implementation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    excerptId: str(),
    excerptText: str(),
    pageReference: str(),
    verificationStatus: str(),
    verifiedBy: str(),
    verificationDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A profile capturing jurisdiction-specific rules, regulatory context, and implementation constraints for a particular country or region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    regionCode: str(),
    regionName: str(),
    regulatoryBody: str(),
    dataRetentionYears: int(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImplementationReference = defineObject({
  apiName: "ImplementationReference",
  displayName: "Implementation Reference",
  pluralDisplayName: "Implementation References",
  description: "A reference to a downstream implementation (e.g., kotoba-lang/insurance) that conforms to one or more identifier specifications, tracking conformance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    implementationId: str(),
    implementationName: str(),
    repositoryUrl: str(),
    conformanceStatus: str(),
    lastConformanceCheck: ts(),
    testCoveragePercent: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckDigitRule = defineObject({
  apiName: "CheckDigitRule",
  displayName: "Check Digit Rule",
  pluralDisplayName: "Check Digit Rules",
  description: "A specific check-digit calculation rule extracted from a primary source, defining the algorithm, weights, and modulus used for identifier validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleId: str(),
    algorithmName: str(),
    modulus: int(),
    weightSequence: str(),
    remainderMapping: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceDocumentContainsExcerpt = defineLink({
  apiName: "sourceDocumentContainsExcerpt",
  one: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceExcerpt,
    metadata: {
      apiName: "excerpts",
      displayName: "excerpts",
      pluralDisplayName: "excerpts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExcerptDefinesSpecification = defineLink({
  apiName: "excerptDefinesSpecification",
  one: {
    object: objSourceExcerpt,
    metadata: {
      apiName: "excerpt",
      displayName: "excerpt",
      pluralDisplayName: "excerpt",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecificationConstrainedByJurisdiction = defineLink({
  apiName: "specificationConstrainedByJurisdiction",
  one: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "specification",
      displayName: "specification",
      pluralDisplayName: "specification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "jurisdictionProfiles",
      displayName: "jurisdictionProfiles",
      pluralDisplayName: "jurisdictionProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecificationImplementedBy = defineLink({
  apiName: "specificationImplementedBy",
  one: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "specificationViaSpecificationImplementedBy",
      displayName: "specificationViaSpecificationImplementedBy",
      pluralDisplayName: "specificationViaSpecificationImplementedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImplementationReference,
    metadata: {
      apiName: "implementations",
      displayName: "implementations",
      pluralDisplayName: "implementations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecificationContainsCheckDigitRule = defineLink({
  apiName: "specificationContainsCheckDigitRule",
  one: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "specificationViaSpecificationContainsCheckDigitRule",
      displayName: "specificationViaSpecificationContainsCheckDigitRule",
      pluralDisplayName: "specificationViaSpecificationContainsCheckDigitRule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckDigitRule,
    metadata: {
      apiName: "checkDigitRules",
      displayName: "checkDigitRules",
      pluralDisplayName: "checkDigitRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "emrClaimsPrimarySourcesToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "emrClaimsPrimarySourcesGovernedRecords",
      displayName: "emrClaimsPrimarySourcesGovernedRecords",
      pluralDisplayName: "emrClaimsPrimarySourcesGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "emrClaimsPrimarySourcesToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "emrClaimsPrimarySourcesDomainItems",
      displayName: "emrClaimsPrimarySourcesDomainItems",
      pluralDisplayName: "emrClaimsPrimarySourcesDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPrimarySourceDocument = defineCreateObjectAction({
  objectType: objPrimarySourceDocument,
  apiName: "register-primary-source-document",
  displayName: "Register Primary Source Document",
  description: "Register a new government-published primary source document into the ontology, capturing issuing authority, jurisdiction, and publication metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentId: reqStr(),
    issuingAuthority: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceExcerpt = defineCreateObjectAction({
  objectType: objSourceExcerpt,
  apiName: "verify-source-excerpt",
  displayName: "Verify Source Excerpt",
  description: "Mark a source excerpt as verified by a domain expert, recording the verifier identity, confidence score, and verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    excerptId: reqStr(),
    excerptText: reqStr(),
    pageReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionProfile = defineCreateObjectAction({
  objectType: objJurisdictionProfile,
  apiName: "update-jurisdiction-profile",
  displayName: "Update Jurisdiction Profile",
  description: "Update an existing jurisdiction profile with new regulatory constraints, egress permissions, or data retention requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileId: reqStr(),
    regionCode: reqStr(),
    regionName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordImplementationConformance = defineCreateObjectAction({
  objectType: objImplementationReference,
  apiName: "record-implementation-conformance",
  displayName: "Record Implementation Conformance",
  description: "Record the conformance status of a downstream implementation against identifier specifications, including test coverage metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    implementationId: reqStr(),
    implementationName: reqStr(),
    repositoryUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractIdentifierSpecification = defineCreateObjectAction({
  objectType: objIdentifierSpecification,
  apiName: "extract-identifier-specification",
  displayName: "Extract Identifier Specification",
  description: "Extract a new identifier specification from verified source excerpts, defining digit widths, check-digit algorithms, and category codes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specificationId: reqStr(),
    identifierName: reqStr(),
    identifierRomaji: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
