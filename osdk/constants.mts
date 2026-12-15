export const REPO_FULL_NAME = "cloud-itonami/app-itonami-emr-claims-primary-sources" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-emr-claims-primary-sou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.emrclaimsprimarysources" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEmrClaimsPrimarySources" as const;
export const ONTOLOGY_DISPLAY_NAME = "EMR Claims Primary Source Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking government-issued primary-source documents that define EMR and claims identifier specifications across Japanese, EU, and US jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "JurisdictionProfile": "entityId",
  "CheckDigitRule": "entityId",
  "SourceExcerpt": "entityId",
  "ImplementationReference": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-primary-source-document": {
    "objectType": "PrimarySourceDocument",
    "primaryKey": "entityId"
  },
  "extract-identifier-specification": {
    "objectType": "IdentifierSpecification",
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
