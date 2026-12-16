export const REPO_FULL_NAME = "cloud-itonami/app-itonami-emr-claims-primary-sources" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-emr-claims-primary-sou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.emrclaimsprimarysources" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEmrClaimsPrimarySources" as const;
export const ONTOLOGY_DISPLAY_NAME = "EMR Claims Primary Source Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for tracking Japanese EMR/claims (レセプト) identifier specifications against authoritative government primary-source documents, ensuring implementation conformance through verified exce" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "emrClaimsPrimarySourcesToRepositoryAnchor",
    "fromObject": "PrimarySourceDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "emrClaimsPrimarySourcesToCanonicalParent",
    "fromObject": "PrimarySourceDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/emr-claims-primary-sources-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrimarySourceDocument": "entityId",
  "IdentifierSpecification": "entityId",
  "SourceExcerpt": "entityId",
  "JurisdictionProfile": "entityId",
  "ImplementationReference": "entityId",
  "CheckDigitRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-primary-source-document": {
    "objectType": "PrimarySourceDocument",
    "primaryKey": "entityId"
  },
  "verify-source-excerpt": {
    "objectType": "SourceExcerpt",
    "primaryKey": "entityId"
  },
  "update-jurisdiction-profile": {
    "objectType": "JurisdictionProfile",
    "primaryKey": "entityId"
  },
  "record-implementation-conformance": {
    "objectType": "ImplementationReference",
    "primaryKey": "entityId"
  },
  "extract-identifier-specification": {
    "objectType": "IdentifierSpecification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
