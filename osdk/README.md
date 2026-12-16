<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-emr-claims-primary-sources — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-emr-claims-primary-sou-v1`
- **Display Name**: EMR Claims Primary Source Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `emrClaimsPrimarySourcesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `emrClaimsPrimarySourcesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PrimarySourceDocument` (PK: `entityId`) — An authoritative government-published document (PDF or text excerpt) that defines identifier rules for EMR/claims codes, such as MHLW notifications or EU EHDS articles.
- `IdentifierSpecification` (PK: `entityId`) — A structured specification for a specific identifier type (e.g., insurance number, medical institution code) including digit widths, category codes, and check-digit algorithms.
- `SourceExcerpt` (PK: `entityId`) — A verified excerpt from a primary source document that maps to a specific identifier specification, serving as the ground-truth reference for implementation.
- `JurisdictionProfile` (PK: `entityId`) — A profile capturing jurisdiction-specific rules, regulatory context, and implementation constraints for a particular country or region.
- `ImplementationReference` (PK: `entityId`) — A reference to a downstream implementation (e.g., kotoba-lang/insurance) that conforms to one or more identifier specifications, tracking conformance status.
- `CheckDigitRule` (PK: `entityId`) — A specific check-digit calculation rule extracted from a primary source, defining the algorithm, weights, and modulus used for identifier validation.
