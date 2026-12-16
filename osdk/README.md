<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-watatsuna — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-watatsuna-v1`
- **Display Name**: Watatsuna Submarine Cable Network Knowledge Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `watatsunaCableNetworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `watatsunaCableNetworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CableSystem` (PK: `entityId`) — A submarine cable system comprising one or more segments connecting landing stations across oceanic routes.
- `LandingStation` (PK: `entityId`) — A physical facility where a submarine cable terminates and connects to terrestrial infrastructure.
- `CableSegment` (PK: `entityId`) — An individual physical span of submarine cable between two landing stations or intermediate repeaters.
- `FaultBulletin` (PK: `entityId`) — A reported fault or outage event on a cable segment, tracked from detection through repair.
- `ChokepointAssessment` (PK: `entityId`) — An analytical evaluation of a maritime chokepoint's fragility based on cable concentration and redundancy.
- `ResiliencePlan` (PK: `entityId`) — A proposed mitigation or hardening plan for a cable system or chokepoint to improve network survivability.
