import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-emr-claims-primary-sources under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPrimarySourceDocument = defineObject({
  apiName: "PrimarySourceDocument",
  displayName: "Primary Source Document",
  pluralDisplayName: "Primary Source Documents",
  description: "A government-issued or standards-body document that authoritatively defines identifier structures, check-digit algorithms, or category codes for EMR and claims processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    issuingAuthority: str(),
    jurisdictionCode: str(),
    publicationDate: ts(),
    isCurrentlyEffective: bool(),
    fileFormat: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierSpecification = defineObject({
  apiName: "IdentifierSpecification",
  displayName: "Identifier Specification",
  pluralDisplayName: "Identifier Specifications",
  description: "A specific identifier rule (e.g., insurance number, medical institution code) extracted or defined within a primary source document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specificationName: str(),
    totalDigitCount: int(),
    checkDigitAlgorithm: str(),
    categoryCodeRange: str(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A profile representing a regulatory jurisdiction (country or region) that governs EMR and claims identifier standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    regulatoryBodyName: str(),
    dataProtectionLevel: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckDigitRule = defineObject({
  apiName: "CheckDigitRule",
  displayName: "Check Digit Rule",
  pluralDisplayName: "Check Digit Rules",
  description: "A formalized rule describing how a check digit is computed for a given identifier specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    weightSequence: str(),
    modulus: int(),
    isRecursive: bool(),
    validationExample: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceExcerpt = defineObject({
  apiName: "SourceExcerpt",
  displayName: "Source Excerpt",
  pluralDisplayName: "Source Excerpts",
  description: "A text excerpt extracted from a primary source document, used for quick reference or automated parsing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    excerptText: str(),
    sourcePageOrSection: str(),
    languageCode: str(),
    extractionDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImplementationReference = defineObject({
  apiName: "ImplementationReference",
  displayName: "Implementation Reference",
  pluralDisplayName: "Implementation References",
  description: "A reference to a downstream code implementation or library that consumes identifier specifications from this ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    implementationName: str(),
    repositoryUrl: str(),
    language: str(),
    conformanceStatus: str(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDefinesSpecification = defineLink({
  apiName: "definesSpecification",
  one: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsJurisdiction = defineLink({
  apiName: "governsJurisdiction",
  one: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppliesCheckDigitRule = defineLink({
  apiName: "appliesCheckDigitRule",
  one: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "checkDigitRules",
      displayName: "checkDigitRules",
      pluralDisplayName: "checkDigitRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckDigitRule,
    metadata: {
      apiName: "specification",
      displayName: "specification",
      pluralDisplayName: "specification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsExcerpt = defineLink({
  apiName: "containsExcerpt",
  one: {
    object: objPrimarySourceDocument,
    metadata: {
      apiName: "excerpts",
      displayName: "excerpts",
      pluralDisplayName: "excerpts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceExcerpt,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImplementsSpecification = defineLink({
  apiName: "implementsSpecification",
  one: {
    object: objImplementationReference,
    metadata: {
      apiName: "implementedSpecifications",
      displayName: "implementedSpecifications",
      pluralDisplayName: "implementedSpecifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierSpecification,
    metadata: {
      apiName: "implementation",
      displayName: "implementation",
      pluralDisplayName: "implementation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPrimarySourceDocument = defineCreateObjectAction({
  objectType: objPrimarySourceDocument,
  apiName: "register-primary-source-document",
  displayName: "Register Primary Source Document",
  description: "Registers a new government-issued primary source document into the ontology, linking it to its issuing authority and jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    issuingAuthority: reqStr(),
    jurisdictionCode: reqStr(),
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
  description: "Extracts a new identifier specification from a registered primary source document, capturing digit counts, check-digit algorithms, and category codes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specificationName: reqStr(),
    totalDigitCount: reqInt(),
    checkDigitAlgorithm: reqStr(),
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
  description: "Marks a source excerpt as verified by a domain expert, confirming its accuracy against the original document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    excerptText: reqStr(),
    sourcePageOrSection: reqStr(),
    languageCode: reqStr(),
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
  description: "Updates the regulatory body, data protection level, or last-updated timestamp for a jurisdiction profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    regulatoryBodyName: reqStr(),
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
  description: "Records or updates the conformance status of a downstream implementation against one or more identifier specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    implementationName: reqStr(),
    repositoryUrl: reqStr(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
