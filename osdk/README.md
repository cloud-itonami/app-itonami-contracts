<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-contracts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-contracts-v1`
- **Display Name**: Itonami Contract Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiContractsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiContractsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Contract` (PK: `entityId`) — A commercial, employment, or government procurement contract represented as a governed JSON-LD artifact.
- `ContractClause` (PK: `entityId`) — An individual clause extracted from a contract artifact, carrying its own validation state.
- `Organization` (PK: `entityId`) — A registered entity such as a corporation, government body, or non-profit organization.
- `Person` (PK: `entityId`) — A natural person represented using only publicly available data, with privacy protections enforced.
- `SocialContract` (PK: `entityId`) — A foundational social agreement such as a constitution, international treaty, or societal norm.
- `ContractValidation` (PK: `entityId`) — A validation record capturing the outcome of a Kotoba S-form validation run against a contract artifact.
