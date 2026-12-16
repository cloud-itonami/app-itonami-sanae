<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sanae — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sanae-v1`
- **Display Name**: Sanae Field-Agriculture Robotics Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sanaeFieldAgricultureRoboticsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sanaeFieldAgricultureRoboticsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FieldCell` (PK: `entityId`) — A bounded agricultural field cell managed by the Sanae robotics organ, representing a discrete plot for seeding, weeding, or harvest operations.
- `SeedingAttestation` (PK: `entityId`) — A governed attestation record documenting a precision seeding operation within a field cell.
- `WeedingPassRecord` (PK: `entityId`) — A record of a herbicide-free weeding pass executed by the Sanae autonomous weeding cell.
- `HarvestAttestation` (PK: `entityId`) — A governed attestation record documenting a harvest operation and yield metrics within a field cell.
- `SoilRegenerationReport` (PK: `entityId`) — An audit report documenting soil health metrics and regeneration outcomes for a field cell.
- `LabourLiberationGate` (PK: `entityId`) — A governance gate controlling displacement-dividend coupling for agricultural labour liberation decisions.
