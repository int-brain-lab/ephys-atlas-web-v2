# Local development bundle

Status: active local-data runbook. Every v10 dataset resolves to an immutable
public HTTPS release; the projection pack and native mesh still require
reviewed local bytes.

The local viewer consumes the same immutable schema-v1 releases and validated
packs intended for HTTP delivery. It does not copy them into a developer-only
format or fall back to synthetic data. Its generated preview catalog retains
the production Ephys Atlas, Genomics and Lipidome project grouping, defaults to a
coordinated **Current local previews** edition, and keeps exact preview IDs as
secondary metadata. Local labels do not imply staging or publication maturity.

## Normal workflow

Use the pinned reviewed bundle when repeatability matters:

```bash
just bootstrap
just data
just dev
```

`just data` reuses and fully validates present artifacts. It downloads a
missing artifact only when the descriptor contains an exact HTTPS source;
v7 resolves all seven published datasets. The projection pack and native mesh
retain reviewed local artifacts and unresolved sources, so full clean-checkout
acquisition still needs those two origins pinned and verified.
`just dev` is read-only and stops on a missing or corrupt launch-critical artifact
or a missing dataset with a resolved source. Run `just data` to acquire it.

For a persistent development server, check its launcher as well as the
repository's recipes: a service that still names `development-bundle-v6.json`
continues to serve the older five-dataset inventory even after `just data`
downloads v7. Update that service to the active v7 descriptor, reload its
configuration and restart it after synchronization. On the fractal Tailscale
host this is `ephys-atlas-dev.service` in the systemd user manager. The local
`artifacts/local-dev/` wrapper preserves the `/atlas/` mount.

The v7 catalog exposes the same seven datasets and exact default immutable
release bytes as production, including edges, MERFISH classes and lipids.
The Vite configuration regression gate compares that inventory and project
grouping with the tracked production catalog snapshot. Local preview editions
remain local identities; historical production versions are not included in
this default-release bundle.

Use the refresh lane on the macOS development machine when you want to know
whether newer upstream data exists:

```bash
just data-refresh-local
just dev-latest
```

This pulls the mutable channel and cluster `latest` aliases, resolves them to
immutable source IDs, and compares those IDs with the reviewed releases. It
launches only when they match. If a new source appears, it stops with an audit
and selection-review requirement; it never applies old scientific choices to
new bytes. Brain-Wide Map stays on its exact D038 preserved source and the
volume stays on the D043 W26 source because neither has an approved mutable
development policy.

## Active v10 identity

[`data/development-bundle-v10.json`](../../data/development-bundle-v10.json)
pins the December 2026 deployment. It is v9 with the channels, volumes and
edges replaced by the published W50 releases (D107), and it lands like
production on `rms_ap` in the W50 volume (D105; see the
[deployment record](../publishing/W50_DEPLOYMENT_20261212.md)). `just data`,
`just dev`, `just dev-latest` and the full local-browser gate use it.

## Historical v9 identity

[`data/development-bundle-v9.json`](../../data/development-bundle-v9.json)
is v8 plus the published Brain-Wide Map release
`legacy-v1-1d908bea-ibl-review-20260908-v1`, restored to the catalog by D101
(see the [deployment record](../publishing/BWM_RESTORATION_DEPLOYMENT_20261126.md)).
The default view is unchanged from v8.

## Historical v8 identity

[`data/development-bundle-v8.json`](../../data/development-bundle-v8.json)
pins the November 2026 deployment. It is v7 with the channels, volumes and
edges replaced by the published W42 channels and W46 volume and edges releases;
the default view is `rms_ap` on the W42 channels release (see the
[deployment record](../publishing/W42_W46_DEPLOYMENT_20261115.md)).

## Historical v7 identity

[`data/development-bundle-v7.json`](../../data/development-bundle-v7.json)
pins the October 2026 W39 deployment: channels, clusters, volumes, edges,
processed AGEA, MERFISH classes and lipids, each by its served root-manifest
size and SHA-256 and exact HTTPS directory, plus the projection pack and
native mesh. The default view is `rms_ap` on the W39 channels release. Brain-Wide
Map is no longer part of the bundle (see the
[deployment record](../publishing/W39_DEPLOYMENT_20261007.md)).

## Historical v6 identity

[`data/development-bundle-v6.json`](../../data/development-bundle-v6.json) was
used by `just data`, `just dev`, `just dev-latest` and the full local-browser gate.
It preserves v5's channels, clusters, Brain-Wide Map, projections, native mesh
and initial view, and replaces only these dataset entries:

| Role | Immutable identity | Maturity |
| --- | --- | --- |
| Volume | `2026_W26-ibl-review-20260917-v2` | published production |
| AGEA | `agea-processed-20260917-v3` | published production |

Both root manifests were checked against the live catalog's served-byte size
and SHA-256. Their exact immutable HTTPS directories are recorded as resolved
sources, so `just data` can acquire them when absent. The complete local v6
graph validates: 7 artifacts, 43,330 files and 1,488,052,370 stored bytes.

These releases include D078 regional histograms. Select a region to load its
companion matrix; changing hemisphere reuses it. The chart keeps each selected
region in its legend during loading, failures and empty results, and explains
when a release has no regional capability. A missing mapping row is distinct
from a stored row containing no valid voxels. No ontology subtree is inferred.
Processed AGEA retains its upstream bilateral-averaging disclosure.

## Historical v5 identity

[`data/development-bundle-v5.json`](../../data/development-bundle-v5.json) pins:

| Role | Immutable identity | Maturity |
| --- | --- | --- |
| Channels | `2026_W32-d050-q14-v1` | reviewed local technical release; not the Q2 paper release |
| Clusters | `sha256-9b5e55215b306f26-d050-d048-q14-v1` | reviewed local technical release |
| Brain-Wide Map | `legacy-v1-1d908bea-d050-q14-linear-full-v1` | reviewed local technical release |
| Volume | `2026_W26-candidate-depth4-d050-q14-linear-full-v1` | reviewed local candidate; Q5 resolved by D075 for a separately built production release |
| Projection pack | `ibl-atlas-projections-2363b6958fbf` | production-intent local asset |
| 3-D mesh pack | `ibl-native-d070-b5f5abc7d0bb3575` | D070 owner-approved, validated-real-local anatomy |
| AGEA | `agea-original-local-preview-86b49971-2cdd9bee-c93e9c5b` | D069 original-value local preview; D078/D079 govern the separately published processed successor |

The available graph is 7 artifacts, 30,157 files and 1,376,287,351 stored bytes.
The core releases and projections are unchanged from v4. AGEA's local copy under
`data/releases/agea/` also contains the two exact hash-bound provenance inputs
declared but absent from the original preview package: `AGEA_ALIGNMENT_REVIEW.json`
and `tools/agea_preview.py`. Their bytes match the committed source files and
manifest hashes; scientific resources and the manifest are unchanged. The original
preview directory was preserved.

Historical v2/v3/v4 descriptors are evidence, not active aliases. In particular,
v4 names an old-contract D042 pack and is not the current rollback command.
A future remote bundle receives a new immutable ID and exact source URLs;
existing descriptors are never retargeted.

## Native anatomy and rollback

Open the normal website with `just dev`, then choose the **3-D** context tab.
The approved Native pack loads lazily, shares feature/anatomy colours and selection,
retains URL camera/explode state, and uses OIT for translucent context. Lab review
controls and the experimental label are not in the normal viewer. Build and
approval evidence: [selected anatomy](../rendering/3D_SELECTED_ASSET.md).

To explicitly run the preserved current-contract D042 rollback with the same
five datasets, without modifying the default descriptor:

```sh
uv run --project builder --extra test --locked python -m tools.development_bundle \
  run --cwd web data/development-bundle-v5-d042-rollback.json -- npm run dev:real
```

`just validate-local-full <url>` validates every available dataset and verifies
the served mesh identity against the active bundle. The opt-in automated
main-website gate is `cd web && npx playwright test --config playwright.native-main.config.ts`.

## Integrity and installation

The descriptor records artifact identity, maturity, bounded destination, root
manifest size/SHA-256, source state, and launch criticality. The synchronizer:

1. validates bounded paths and identities;
2. reuses a destination only after complete graph validation;
3. stages a resolved download on the destination filesystem;
4. verifies every declared encoded size and SHA-256 before decoding;
5. runs the existing release/projection/mesh validator;
6. installs atomically under an advisory lock.

Resource transport uses at most eight concurrent downloads. Every discovered
graph is checked for disk capacity before its next bounded batch, and integrity
verification, graph discovery and filesystem admission remain sequential.
Statistics and volume-summary resources resolve from the directory containing
that document, matching the release validator and browser readers. A failed
download from a resolved source is always reported, including optional datasets;
only an absent artifact with an unresolved optional source may be skipped.

It never overwrites corrupt or immutable output, resolves a mutable alias,
silently substitutes an older release, or uploads private Parquet/NPZ/LUT/donor
inputs. An absent optional mesh is reported; a present but invalid mesh fails.

## macOS versus Linux

macOS is for fast source refresh, validation, UI work, and scientific preview.
Platform-dependent numeric serialization or font rasterization differences are
acceptable there because macOS-built releases are not publishable. Linux is the
sole canonical release build, preflight, and publication environment under
D062. Production releases record OS/machine/Python/NumPy provenance and must
pass, on clean `main`:

```bash
just production-release-preflight data/releases/<dataset>/<release-id>
```

This is a mandatory precursor to the implemented S3 publication transaction;
passing it does not authorize publication. Candidate/local IDs, mutable source
IDs, non-Linux provenance, dirty/non-main worktrees, and mismatched builder
commits fail closed.

## Remaining distribution work

Q8 is resolved and the initial production deployment is complete. D075 resolves
Q5 with depth-four orthogonal slice packs; D079 publishes the processed AGEA
and regional W26 successors. See the
[deployment record](../publishing/REGIONAL_DISTRIBUTION_DEPLOYMENT_20260917.md).

Pin resolved immutable HTTPS sources for the remaining v6 roles, verify
remote served bytes, and prove complete acquisition and viewer startup from a
clean checkout. Preserve v5 and the rollback descriptors as local-preview evidence.
Q2/Q9 concern the later paper snapshot and defaults, not this acquisition work.
The [implementation plan](../IMPLEMENTATION_PLAN.md) tracks the remaining task.
