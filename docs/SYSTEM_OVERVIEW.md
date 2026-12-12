# System overview

Status: active system and documentation map.

ElectRA (Electrophysiology Reference Atlas) turns pinned scientific inputs into validated,
immutable browser releases. Public exploration is designed to use static
object-storage reads; scientific transformation happens before publication,
never in the publisher or browser.

## End-to-end flow

```text
canonical scientific source
    -> pinned source bytes and explicit scientific recipe
    -> dataset-specific Python builder
    -> shared deterministic schema-v1 serialization and validation
    -> immutable release plus provenance
    -> authorized publication to object storage/CDN
    -> catalog and mutable aliases outside immutable releases
    -> verified HTTP or local resource reader
    -> browser application session
    -> retained 2-D / optional 3-D rendering and UI
```

These boundaries are deliberate:

- A canonical scientific object is an input, not necessarily an efficient
  browser transport. A derived transport records provenance back to it.
- Builders perform scientific selection, transformation, aggregation, and
  deterministic release serialization. Publishing accepts already-built
  releases and performs no scientific transformation.
- Release directories are immutable. Catalogs and aliases may change, but
  they resolve to immutable release IDs outside those directories.
- Published HTTP and browser-local data use the same schema-v1 graph and
  materializers. IndexedDB changes transport, not scientific meaning.
- Synthetic fixtures prove contracts and behavior only. A validated real
  local release is still not a staging or published-production release.
- D088 (superseding D062's Linux-only rule) allows release builds and
  publication from macOS or Linux. Builder provenance records OS, machine,
  Python, and NumPy, and preflight requires them to match the publishing host,
  so the environment stays auditable.

## Product components

| Component | Responsibility | Primary authority |
| --- | --- | --- |
| Scientific sources and recipes | Pin source identity and make population, QC, transform, aggregation, and validity choices explicit | [`docs/data/README.md`](data/README.md) |
| Builders | Load dataset-specific sources and emit deterministic release graphs | `builder/` and dataset recipes |
| Release contract | Define manifests, feature representations, resources, statistics, volume geometry, and integrity | [`schema/v1/README.md`](../schema/v1/README.md) |
| Publishing | Locally stage, validate, publish, and manage aliases/catalogs with temporary scoped AWS authorization; retain the hosted capability API as an optional future path | [`docs/publishing/S3_DEPLOYMENT.md`](publishing/S3_DEPLOYMENT.md) and [`docs/publishing/API.md`](publishing/API.md) |
| Browser data layer | Validate and materialize the same contract through HTTP or local resource readers | `web/src/data/` |
| Application/domain | Own dataset lifecycle, state, URL history, cancellation, and presentation resolution | `web/src/application/`, `web/src/domain/`, and `web/src/core/` |
| Rendering | Maintain retained registered/static 2-D viewports and the optional sibling 3-D context | [`docs/rendering/README.md`](rendering/README.md) |
| UI | Compose accessible plain-DOM controls around application state | `web/src/ui/` |

## Scientific and rendering identity

Three identities must not be conflated:

- `reference_space_id` names the world coordinate frame and is the required
  equality before independently gridded anatomy and volume layers composite;
- grid identity includes shape, ordered axes, affine, index-center convention,
  and voxel-edge extent;
- asset, pack, and release IDs identify immutable encodings and do not prove
  scientific compatibility.

The launch 2-D workspace uses one ML/AP/DV world cursor on the native bilateral
10 µm Allen grid. Registered coronal, sagittal, and horizontal views compose
retained anatomy SVG and optional scalar-volume Canvas layers. Top and Swanson
are affine-free static regional SVG views. The optional retained 3-D anatomy
context shares regional presentation and selection state but does not render
encoding volumes or replace the launch-critical linked 2-D workspace.
Its owner-approved native anatomy is fixed by D070 and the hash-bound
`docs/data/NATIVE_3D_SELECTION.json`; D042 is retained only as rollback evidence.

## Artifact maturity

Keep implementation and scientific maturity separate:

| Maturity | Meaning |
| --- | --- |
| Synthetic/test-only | Deterministic contract or browser fixture with no scientific claim |
| Validated-real-local | Built from pinned real inputs and validated locally, but not remotely staged or published |
| Staging | Deployed to an authorized non-production origin for delivery and browser evidence |
| Published-production | Immutable public bytes and catalog entries approved for production use |

Promotion from local to staging is not a relabel. A release entering the
publication workflow must be rebuilt on clean `main` and pass
`just production-release-preflight <release...>`.

## Documentation authority

Different documents answer different questions; there is no single universal
precedence order.

| Question | Authority |
| --- | --- |
| What must launch? | [`LAUNCH_SPEC.md`](LAUNCH_SPEC.md) |
| How does each launch criterion map to current evidence or a gap? | [`LAUNCH_READINESS_AUDIT.md`](LAUNCH_READINESS_AUDIT.md) |
| What is the system and how does data flow? | This overview and [`ARCHITECTURE.md`](ARCHITECTURE.md) |
| What policy or product choice is accepted? | Effective index and historical bodies in [`DECISIONS.md`](DECISIONS.md) |
| What is implemented now? | Code/tests, summarized by [`INTEGRATION_STATUS.md`](INTEGRATION_STATUS.md) |
| What should be done next? | [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) and its linked focused runbook |
| What must an agent not choose? | [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md) |
| What is the scientific source and recipe? | [`data/README.md`](data/README.md), dataset recipes, and selection artifacts |
| What is the wire/release contract? | [`schema/v1/README.md`](../schema/v1/README.md) and `schema/v1/` |
| Why was a candidate accepted or rejected? | Frozen decision, audit, benchmark, or review evidence |
| How is an operational task performed? | A document explicitly labelled as a runbook |

Focused documents use these status concepts: `active`, `accepted`, `blocked`,
`runbook`, `frozen evidence`, `superseded`, and `retired`. Artifact maturity is
recorded separately and must never be inferred from a document's status.

The MkDocs site rooted at [`index.md`](index.md) is a reader navigation layer
over these repository documents plus generated public Python API reference. It
does not supersede their scoped authority, and its current configuration is
local/CI-buildable only rather than a published site.

## Current execution boundary

The 2026-12-12 W50 deployment ([record](publishing/W50_DEPLOYMENT_20261212.md)),
the 2026-11-26 Brain-Wide Map restoration ([record](publishing/BWM_RESTORATION_DEPLOYMENT_20261126.md))
on top of the 2026-11-15 W42/W46 deployment ([record](publishing/W42_W46_DEPLOYMENT_20261115.md))
and the 2026-10-07 W39 deployment ([record](publishing/W39_DEPLOYMENT_20261007.md))
is the latest production state: the Ephys Atlas, Brain-Wide Map, Genomics and
Lipidome projects are live. D101 reversed D100's exclusion of the D094 BWM
restoration. D096 adds
catalog removal guards and independent inventory QA. The initial IBL review website is live at `electra.iblcore.org` (D104; the former `ephys-atlas.iblcore.org` redirects), with the
approved regional datasets, ephys volumes, AGEA and native 3-D anatomy. D074 keeps this
deployment separate from Q2 (paper channel vintage), Q9 (paper aliases/defaults)
and Q19 (processed AGEA publication promotion). D075 resolves Q5 with the real-origin depth-four volume benchmark, and the
new production volume release is now catalogued. Q8's selected origin, access
and routing have been exercised successfully.

The live AGEA mapping remains the D074 original-value release. D077 selects an
audited processed successor and its nonzero-label validity policy; the complete
candidate is validated locally but is neither staged nor published. D078
accepts source-native AGEA registration for descriptive regional aggregation;
Q19 retains only promotion authorization.

D088 fixes the execution environment independently of those choices: releases
may be built and published from macOS or Linux with matching provenance
(D062's Linux-only rule is superseded).

Use [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) for the exact next
testable actions and [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md) for their stop
conditions.
