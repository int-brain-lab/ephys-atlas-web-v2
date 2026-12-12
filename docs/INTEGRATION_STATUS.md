# Integration status

Status: active initial-deployment capability matrix.

Last updated: 2026-12-09 on `main` for the D104 `electra.iblcore.org` hostname.

D104 makes `electra.iblcore.org` the primary hostname on distribution
`ET6VJW8JWAGVR`; former-host pages redirect permanently and data URLs stay valid
on both hosts. Analytics, CI deployment checks and production verification
target the primary host.

D103 implements ElectRA (Electrophysiology Reference Atlas) branding in the
landing page, viewer and help, with descriptive dataset labels over unchanged
catalog identities. It was reviewed in PR #24 and is on `main`, so it deploys
with the browser code; the live BWM catalog/defaults, D102 crossplot behavior
and sequential colormaps from PR #23 are preserved. The existing abstract
favicon and historical real-data landing capture evidence are retained.

Code and tests are the implementation authority. This file summarizes current
capability and artifact maturity; it links to evidence instead of repeating
completed implementation diaries.

On 2026-10-13, D094 restores BWM's existing project/edition/release in the tracked
curator configuration, alongside all seven W39-era datasets. D100 dropped it
from the W42/W46 promotion; on 2026-11-26 D101 restores it again on top of the
live W42/W46 catalog, and the restoration was promoted to production that day
(see the [deployment record](publishing/BWM_RESTORATION_DEPLOYMENT_20261126.md)).
D096 implements shared filesystem/S3 removal guards, exact hash-bound retirement
records, transition history, and independent expected-inventory production QA.

The Regions selector now separates pure search/folding, value order, selection,
range anchors, keyboard focus and hover transitions from its retained DOM adapter.
The [shared anatomy contract](https://github.com/int-brain-lab/ibl-anatomy/blob/81bd7d79044e4dc3a528abe50a0296381143f03e/docs/REGION_SELECTOR_CONTRACT.md)
is the behavior authority, pinned by `web/test/fixtures/region-selector-lock.json`.
All three mirrored bundle files have checked SHA-256 hashes; its twelve scenarios
exercise 51 shared transitions offline. Search uses Unicode default lowercasing
and ECMAScript trimming, preserves substring/context behavior and highlights
original code points correctly when lowercasing expands them. DOM rows, focus,
accessibility, animation and application selection/Auto-slice ownership remain
in the browser adapter.

Local validation passed `just check` (258 browser tests and four documentation
screenshot checks), plus production `just site-compatibility`; optional real D070
unit fixtures remain skipped. The selector fixture integrity/conformance tests
and documentation checks validate the finalized upstream pin. This evidence
establishes local implementation. The exact clean unpublished candidate also
passes production-origin checks over all seven discovered real datasets and
the registered/static projections, URL/navigation state and optional 3-D view.
The [automatic site deployment runbook](publishing/AUTOMATIC_SITE_DEPLOYMENT.md)
remains the gate for CI publication and post-push live verification; candidate
verification itself does not publish the site.

## Product architecture

2-D selection preserves selected semantic regional fills and scalar-volume colors.
Unselected anatomy is darkened by 28% when the selection is visible in that view;
the background and views without a represented selection stay unchanged.
The local selection-visibility review now uses retained
topmost dark/white outlines with a union interior cutout, preserving regional
fills and scalar pixels even when later anatomy paths cover the old border.
Tiny selections show a five-second acronym locator; clicking their selected
entry repeats the locator without navigation. Each view explains absent or
partially represented selections. Downloads omit these presentation overlays.
Each orthogonal header and the Top/Swanson/3-D context header offers a nearby
Clear action for the shared selection, disabled when nothing is selected.
Context uses a compact native view selector beside its actions. Orthogonal
headers stack their title and coordinates to the left of those same actions,
keeping every header compact without clipped labels or a scrollbar.

| Capability | Implemented state | Evidence/maturity | Remaining production work |
| --- | --- | --- | --- |
| Release contract | Schema v1 is the sole builder, browser HTTP/local, publishing, fixture, and download contract; no v0.1 adapters remain. | Cross-language valid/invalid corpus and deterministic golden fixture are green. | None for contract machinery. |
| Browser boundaries | `core/domain`, `application`, `data`, `rendering`, and `ui` dependencies point inward; catalog IDs and feature catalogs remain open/data-driven. | Architecture tests are green; the [frontend lifecycle audit](FRONTEND_LIFECYCLE_AUDIT.md) records race fixes and bounded follow-ups. | None for current launch behavior. |
| Usage analytics | D083 adds production-only manual Umami tracking: one pageview and six once-per-document events, sanitized metadata, no custom properties, bounded queues and failure isolation. | [Contract and verification](frontend/ANALYTICS.md); deterministic transport tests and browser action coverage use synthetic fixtures and mocked delivery. | Deploy the updated site and verify receipt in Umami; no analytics deployment is claimed by this implementation. |
| 2-D workspace | One retained `ProjectionViewport` per registered frame composites scalar Canvas, regional SVG, guides, interaction, and errors. Top/Swanson use affine-free retained static viewports. Bounded, locally persisted desktop pane resizing/collapse gives space back to the retained workspace without changing share URLs or mobile drawers. | Production projection pack and responsive pane/keyboard Chromium coverage are green. | Published; HTTPS hashes and live Chromium/Firefox workflows verified. |
| Scientific navigation | One URL-v4 ML/AP/DV cursor drives the native bilateral 10 µm grid; sparse 80 µm SVG sampling changes display only. | Parent/sparse/projection-pack validation and performance evidence are complete. | Production-origin delivery verified. |
| Optional 3-D context | A sibling retained Three.js viewport shares regional presentation/selection and owns camera, explode, GPU lifecycle, and failure isolation. Volume features remain anatomy-only in 3-D. | D042 real pack is losslessly repackaged; Chromium plus owner Safari/Firefox review passed. The D066/D068 real native review-only pack preserves 966,645 triangles in 1,140 components. Pointer picking is suppressed during camera drags. CPU component bounds accelerate exact triangle queries; hover coalesces to the latest position at 32 ms without postponing feedback during continuous movement. See [picking evidence](rendering/3D_PICKING.md). The independent `ibl-atlas-assets` Python reader and web TypeScript adapters now match exact D070 vertex/face presentation fingerprints and strict physical/left/logical region views through one immutable asset-set lock. | D070 owner approval closes Q18 and selects the exact native movements/boundary. The approved pack is the v5 bundle's default; lazy loading, retained shared presentation/OIT and all five local datasets pass real-site Chromium checks. D042 cut/cap remains rollback evidence. Normal-view label is implemented; the D070 pack is published and the live Chromium 3-D check passes. |
| Integrity/cache | Encoded resources are byte-size/SHA verified before persistent admission; corrupt entries are evicted/retried; decoded identity includes hash plus decode contract. | HTTP/local/mesh/projection/volume tests are green. | Opaque gzip, immutable cache, Range and denial behavior verified at CloudFront. |
| Release environments | Builders record OS, machine, Python, and NumPy. Production preflight requires Linux, clean `main`, exact HEAD provenance, immutable IDs, and a fully valid release graph. macOS real-data catalogs are labelled Local. | Deterministic preflight tests and complete local-bundle validation are green. S3 release planning/apply invoke the same preflight on a private snapshot. | Initial direct production transactions verified under D074. |

Stable boundaries and end-to-end flow are in
[`SYSTEM_OVERVIEW.md`](SYSTEM_OVERVIEW.md) and
[`ARCHITECTURE.md`](ARCHITECTURE.md). Rendering evidence is indexed by
[`rendering/README.md`](rendering/README.md).

The shared 3-D renderer now uses [weighted blended OIT](rendering/3D_TRANSPARENCY.md)
for translucent context, with opaque-depth occlusion and a single-pass opaque
fast path. Synthetic order/recovery tests and real Native / D042 Chromium checks
pass; D070 records owner acceptance and waives additional Firefox/Safari review for this 3-D selection, without claiming unmeasured hardware performance.

Loading feedback uses the shared plain-DOM `OperationStatus` component and
stylesheet. Empty 2-D, Top/Swanson and 3-D views show centred download/preparation
feedback; retained images show a compact update badge, including on phones.
Registered slice progress keeps the D076 150 ms delay, and speculative
“Preparing slices” activity remains independent of foreground readiness.
Retained pixels cannot be inspected as newly requested data; the slice badge
identifies the previous displayed coordinate. Busy view announcements live
outside their busy subtree. Reduced-motion mode stops the shared spinner.
Slice updates preserve the renderer's wheel hit target throughout a continuous
trackpad gesture; capture handlers block only stale region inspection/selection.
Passive update badges allow wheel input through. Browser hit-testing regressions
in `slice-scroll.spec.ts` cover continued small-delta scrolling during a delayed
pack and stale-picking suppression, with Chromium, Firefox and Linux WebKit
coverage. Native macOS trackpad confirmation remains a manual check.

Feature summary, distribution, comparison and regional values distinguish
pending data from loaded empty/non-finite values. The anatomical tree keeps its
buttons, keyboard focus, expansion and scroll position through value updates;
volume mode explicitly labels regional values as anatomy-only. Region-name
metadata, selected-region volume counts, static maps, individual slice views,
3-D geometry and artifact downloads report failures and Retry locally. Dataset
and feature failures retain generation guards and explicit retry scope.
Download rows remain stable across unrelated view updates and cannot close a
newer dialog when an obsolete row finishes.

3-D loading lasts through the first successfully rendered model frame. The
explode slider remains disabled until ready; model Retry recreates only that
viewport and retains URL camera/explode state. Browser evidence covers delayed
resources, error recovery, desktop/tablet/phone retained slice feedback,
region-name failure isolation, exact volume-count retries and artifact download
recovery in `operation-loading.spec.ts`, `regional-loading.spec.ts`,
`feature-loading.spec.ts` and `scene3d-context.spec.ts`. These checks use canonical
synthetic test inputs; local real-data Tailscale preview instructions remain in
ignored `artifacts/local-dev/README.md`.

Ready region hover now updates retained highlight classes, tree/histogram feedback
and shared 3-D presentation without full application/control renders or scalar
Canvas repaint. Selection changes update existing tree membership attributes
without recreating values, search highlights or hierarchy. Browser regressions
preserve focus, folds and range-selection behavior. The real-data interaction
benchmark and reload-safe live Chrome recorder are documented in
[region interaction performance](rendering/REGION_INTERACTION_PERFORMANCE.md);
measurements are local evidence, not a production deployment claim.

## Scientific datasets

| Dataset | Builder and browser machinery | Current real artifact maturity | Blocker/next action |
| --- | --- | --- | --- |
| `ephys_atlas_channels` | Dynamic raw/denoised discovery, explicit `inside` recipe, Allen/Beryl/Cosmos summaries, D050 distributions, provenance, HTTP acceptance. | Published `2026_W32-ibl-review-20260908-v1` from the reviewed recipe; not the final paper freeze. | Q2 paper vintage remains separate; initial live browsing passed. |
| `ephys_atlas_clusters` | D038/D044 all-row 14-feature recipe, deterministic summaries, D048/D054 presentation, D050 distributions, HTTP acceptance. | Published `sha256-9b5e55215b306f26-ibl-review-20260908-v1` from the frozen source. | Initial live browsing passed. |
| `brainwide_map` | D038 five-family Beryl-only legacy adapter, equivalence coverage, D050 distributions, HTTP acceptance. | Published `legacy-v1-1d908bea-ibl-review-20260908-v1` from all six exact hash-pinned Parquets. | Initial live browsing passed. |
| `ephys_atlas_volumes` | Both schema transports, exact D043 mapping/validity, retained Canvas slices, inspection, D050 global distributions, deterministic D078 signed companions, lazy verified materialization, Both/Left/Right overlays and exact-count export. | Published `2026_W26-ibl-review-20260908-v1` remains immutable; validated-real-local `2026_W26-candidate-depth4-regional-20260917-v1` adds D078 companions for all 41 features. | D079 authorizes a clean-`main` production successor and new immutable edition. |
| `agea` | Original and processed full-catalog builders, shared metadata bundle, recipe-specific validity masks, linked slices, deterministic D078 signed regional-companion builders, lazy verified browser materialization, exact Both/Left/Right region overlays and exact-count export. | Published `agea-original-20260908-v1`; validated-real-local `agea-processed-20260917-v3` D077/D078 successor with all 4,345 experiments. | D079 authorizes clean-`main` rebuild, preflight and publication promotion. |
| `local` | Same schema-v1 graph and materializers; public regional and explicit-grid volume `ibl_ephys_atlas` authoring; deterministic validated ZIP packaging; strict bounded two-phase browser import, atomic IndexedDB admission/deletion, inventory, and integrity recovery. | Real regional and 467 MiB/6,807-entry volume archives pass Chromium, Firefox, and native Safari import/reload checks; near-1 GiB and 20,000-entry boundaries pass Chromium/Firefox; adversarial, cancellation, quota, rollback, reload, delete, and recovery regressions are recorded. | Supported capacity remains provisional pending native-Safari quota/RSS and representative end-user-device evidence; publish the Python distribution only after authorization. |

Dataset source, recipe, selection, release, and audit ownership is indexed by
[`data/README.md`](data/README.md). The final paper-facing source vintage and
all remaining choices are governed by [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md).

D067 activates independent AGEA development. The pinned full-catalog source
audit and Chromium/Firefox metadata/whole-volume transport benchmark are
implemented, including independent slice hashes and cache recovery checks.
D069 now adds the [main-website AGEA local preview](data/AGEA_LOCAL_PREVIEW.md):
4,345 original experiments, shared schema-v1 metadata-bundle HTTP/local-validation
support, fully scrollable virtualized feature search, linked anatomy, and 64 MiB/256
entry verified caching with quota fallback. Real-data Chromium tests pass;
D074-authorized `agea-original-20260908-v1` is now published; registration remains
historically provisional. D078 now accepts the source-native registration for
descriptive regional aggregation; D079 authorizes production promotion.
Compact virtual rows, deferred bounded cache admission, recent decoded-source
reuse, stride-based decoding and retained anatomy-tree rows reduce gene-switch
work; local before/after evidence is recorded in the preview runbook.
See [AGEA evidence](data/AGEA.md).

D077 pins and selects the upstream processed binary. The complete processed
D078 successor preserves all source float16 values, classifies only
nonzero-label voxels as valid, adds exact Allen/Beryl/Cosmos companions, passes
schema validation and the real-release Chromium suite, and has deterministic
visual and regional reviews. It is not staged or published; see the
[candidate review](data/AGEA_PROCESSED_REVIEW.md) and
[regional review](data/VOLUME_REGIONAL_DISTRIBUTION_REVIEW.md).

The separate development-only [AGEA coverage lab](data/AGEA_COVERAGE_LAB.md)
now loads the full pinned original experiment catalog, linked source-index
slices, coverage categories, mask comparison, voxel inspection, histograms,
aggregate measurement frequency and downloadable exploratory reports. It has
real-data Chromium interaction/failure/mobile coverage and no production
dataset or registration claim.

Its alignment mode uses the actual retained website projection viewports and
fixed source-transform evidence. The dark-theme guided review records judgments
across five starting locations, with optional original expression, additional
overlays and coordinate diagnostics. Exported judgments do not approve biological
registration; the CCF-derived reference image is not independent evidence of it.

The [AGEA stripe review report](data/AGEA_STRIPE_REPORT.md) adds deterministic
missing-slab/intensity diagnostics, full-catalog screening, six exact Allen
archive comparisons, Ptpru section-projection evidence and a reproducible
12-page PDF. Controls and source checks pass; flags remain unadjudicated
screening evidence. D077 resolves successor source/validity, D078 resolves
regional registration and D079 authorizes publication promotion.

## Scalar exploration

Regional HTTP/local exploration is implemented end to end: dynamic feature and
parcellation discovery, region metadata/search/tree/ranking, shared list/SVG
selection and hover, descriptive summaries, global/selected distributions,
comparison tray/sheet, contextual CSV/artifact downloads, and URL state.

Channels/volumes navigation preserves a shared canonical feature quantity,
including differently named raw/denoised channel variants. Exact-release
selection memory provides missing-feature fallback and raw-variant round trips;
URL hydration remains authoritative. The deterministic matcher is scoped to
these two datasets and rejects unresolved ambiguity. See
[feature continuity](frontend/DATASET_NAVIGATION.md#feature-continuity-between-channels-and-volumes).

D050 is the sole implemented distribution contract. Linear, Log, and Signed
log are synchronized value scales; Full and Focused are independent domains
used by global, selected, and compact histograms with exact whole-population
tails. D053 preserves off-scale color bounds without clamping. D054 closes Q14
with complete owner-reviewed selections for all 155 feature/representation
entries, retaining D052 and D048 exactly. Four new immutable D054-bound
releases pass complete graph validation, byte-identical rebuilds,
dataset-specific Chromium acceptance, and integrated v4 bundle validation; the reviewed recipes have since been rebuilt and published for the D074 initial
deployment, including the D075 production volume release. See
[`data/DISTRIBUTION_AUDIT_EVIDENCE.md`](data/DISTRIBUTION_AUDIT_EVIDENCE.md).

The bounded D057 presentation follow-ups are implemented. Regional standard
deviation is selectable when present; one classified Matplotlib-derived
palette registry drives SVG, Canvas, and legends; Auto resolves a
representation preference with a Berlin fallback (D080); and Coolwarm is available
only with an explicit finite release-owned diverging center. Shared piecewise
normalization covers regional, volume, and legend rendering without inventing
a midpoint. Region rows use shared-domain dot tracks rather than unlabelled
fill proportions. Q16 continues to retain every real-feature palette and
center selection; the implementation changes only synthetic fixtures.

The shared sequential palette registry also offers YlGn, Purples, and Reds,
using pinned Matplotlib 3.11.1 lookup tables across views and legends. Manual
selections persist in URL state; existing Auto defaults are unchanged.

D081 implements scalar-presentation behavior: Berlin is the Auto
fallback only when a finite release-owned diverging center exists, otherwise
Viridis; explicit palettes persist across features, and range Reset clears only
the manual interval. A URL-persisted, zero-safe pseudo-log color mapping is
independent of the release-owned distribution axis; exact histograms remain on
that axis. The implementation is local pending owner review with real data
before any push or deployment. Q16 continues to retain real-feature palette
and center selections.

D087 adds Quantile uniform and Quantile Gaussian color mappings. The browser
derives rank maps from the colored regional statistic or the full-domain
valid-voxel binnings; exact histograms and the distribution axis are unchanged.
The owner reviewed the prototype locally with real channel and volume data.

D076 adds progressive nearby-first encoded SVG cache warming after visible
rendering, next-pack decoded SVG prefetch in the observed direction, bounded directional active-volume prefetch, and per-view updating
feedback that retains the previous pixels until replacement rendering completes.
User-directed SVG prefetch preempts an active generic cache-fill transfer, which resumes afterward. Foreground and background request budgets are assessed separately. Empty views show Loading atlas immediately, and
uncached slice navigation shows Loading slice without a delay; background
prefetch never holds the visible view busy.

## Volume exploration

The retained volume path supports `chunks3d` and `orthogonal_slice_packs`,
float16/float32, optional gzip, explicit storage axes, affine mapping,
sentinel/mask validity, transparent invalid voxels, nearest-neighbor paint and
inspection, atomic anatomy/scalar navigation, URL layer controls, consumer-safe
cancellation, and one 96 MiB active-feature decoded budget.
Pointer inspection suppresses tooltips for voxels classified exactly as
outside while preserving valid, missing, unsupported-validity, and out-of-grid
diagnostics.

D043 fixes the exact W26 reference space, grid, affine, voxel-center convention,
and `0.0` outside semantics. Full depth-4/depth-8 candidates and local/network-
profile evidence favor depth four. D075 now confirms depth four with the 180-trial real CloudFront slider matrix
and all-41-feature correctness sweep. See
[`data/VOLUME_2026_W26_EVIDENCE.md`](data/VOLUME_2026_W26_EVIDENCE.md).

## Local data and downloads

Share, Data details, current regional CSV, selected comparison CSV, and declared
immutable artifact downloads are implemented through the shared resource-reader
boundary. Published artifacts are verified before download; local artifacts
use the same interface after complete import validation.

D051 approves one `.ibl-ephys-atlas.zip` containing the schema-v1 graph, a
public `ibl-ephys-atlas` Python authoring package, `iblatlas` authority, and
persistent Local management. The single implemented `ibl-ephys-atlas`
distribution contains the public `ibl_ephys_atlas` and internal
`ephys_atlas_builder` namespaces plus an exact generated copy of schema v1.
The Allen regional API accepts explicit IDs or acronyms through a caller-owned
`BrainRegions`, distinguishes already-aggregated values from repeated
observations, requires explicit mean aggregation and hemisphere folding, emits
neutral Linear/Full releases, and writes deterministic independently validated
ZIPs. Wheel tests verify both namespaces, schema parity, dependencies,
metadata, and the retained internal CLI. The public API exactly regenerates the
committed `fixtures/authored-regional-v1.ibl-ephys-atlas.zip`, which a dedicated
Chromium test imports through the ordinary browser path.

The browser has a pinned zip.js strict reader and separates read-only preview
preparation from explicit local-only atomic IndexedDB admission. Its
preview/confirmation UI, Local identity, reload persistence, no-network local
resource reads, and duplicate rejection have automated Chromium evidence.
Repeated observations can also request Beryl/Cosmos outputs: the package folds
signed Allen identities, remaps every original row through `BrainRegions`, and
only then computes target means. Root/void mapping results fail closed, and
already-aggregated values remain Allen-only to avoid means of means.
The active local release can be deleted atomically after confirmation; the app
then selects a deterministic published fallback without retaining the deleted
history checkpoint. Deletion preserves other local releases and permits exact
reimport. Quota exhaustion gives atomic recovery guidance, and Share discloses
that a local URL transfers no data before accessing the clipboard.
The manager inventories every release with exact source identity, import time,
stored Blob bytes, resource count, and integrity state. Origin-wide browser
usage/quota and persistence are reported separately. Explicit verification
replays the complete schema graph and integrity checks from a retained root
manifest; legacy rows remain truthfully unverifiable, and damaged releases use
atomic delete/reimport recovery. Published browsing remains available when
local storage is unavailable. The measured campaign retained the 1 GiB ZIP,
20,000-entry, 1.5 GiB expanded-data, and 1000:1 ratio ceilings while raising
the aggregate declared decoded-resource budget to 3 GiB. Chromium and Firefox
passed the measured boundary archives; native Safari passed the real regional
and volume imports. Playwright WebKit on Linux previewed the archives but its
WPE IndexedDB implementation rejected Blob/File storage, so it is recorded as
a platform limitation rather than Safari evidence. Process-tree peak RSS and
native-Safari quota were not captured, and broadly supported capacity remains
provisional. See
[`data/LOCAL_IMPORT_CAPACITY_EVIDENCE.md`](data/LOCAL_IMPORT_CAPACITY_EVIDENCE.md).
Public volume authoring uses factory-verified geometry from an
already-created `AllenAtlas`, preserves float16/float32 values, requires
explicit mask or sentinel validity, and computes valid-only summaries. Its tiny
synthetic archive is exactly regenerable and has Chromium import, rendering,
navigation, and IndexedDB-only reload evidence. PyPI publication remains
incomplete. See the binding
[`data/CUSTOM_DATA_AUTHORING.md`](data/CUSTOM_DATA_AUTHORING.md) and
implemented-path [`data/CUSTOM_DATA_TUTORIAL.md`](data/CUSTOM_DATA_TUTORIAL.md).

## Publishing and deployment

GitHub CI deploys the site after the Python and web gates on `main`, using a
scoped AWS OIDC role and a `main`-only production environment. The first manual
run passed on 2026-09-28; see the
[automatic site deployment runbook](publishing/AUTOMATIC_SITE_DEPLOYMENT.md).
No scientific data or catalog publication is attached to a code push.

The 2026-10-07 compatibility repair binds a separately generated production
navigation companion to the unchanged public projection pack. Offline checks in
`just check` and PR CI validate the actual production artifact profile against
served-byte manifest snapshots, including exact companion bindings, coordinate
contracts, signed mappings and supported schemas. Site receipts record and
revalidate this evidence. The browser now verifies projection root size/SHA.
Deployment checks the exact unpublished build against production dependencies and
exercises the live viewer after publication; synthetic production-packaging tests
are explicitly test-only evidence. Production catalog apply checks the proposed
discovery graph in the running site before writing. Local, candidate-build,
publication and live behavior remain separate evidence classes; the automatic
deployment run records the last two.

The capability-token publishing service supports resumable private staging,
byte-size/SHA/schema validation, immutable publication, administrative aliases,
bounded requests, process-safe filesystem mutations, and external validation.
Its curator-owned compiler now promotes the cross-dataset project/edition
catalog explicitly, persists immutable edition identity history, and leaves the
last-known-good catalog visible when validation fails. Ordinary dataset
publication cannot grant public discovery, edition membership, or defaults.
D060 keeps that implementation as an optional future
multi-publisher path; no publishing server will run for the initial deployment.
The selected initial path is a local repository publisher using temporary,
least-privilege AWS credentials while preserving the same validation,
immutability, resumability, and catalog-last guarantees. The first S3 slice is
implemented in `tools/s3_publish.py`: offline plans, canonical preflight of a
private snapshot, complete declared-file inventory, private create-only
reservation/staging, SHA-256/size/header verification, immutable dependencies
before manifest, completion marker, and conditional dataset-index update last.
Retries reuse verified objects and preserve concurrent index changes. No AWS
mutation calls were made during implementation. The additional S3 curator path
uses the shared compiler, immutable cumulative edition history, unique public
catalog generations and a conditional catalog-last write. Pack/site transactions
reuse immutable verified staging; the production Vite wrapper excludes inherited
dev data/defaults and binds each build to explicit same-origin dependencies.
Its tracked optional `default_view` config supplies the approved feature,
representation and 2-D startup defaults after validation against the curator
input; D105 lands on the W46 encoding volumes. The
tested route function is deployed on the existing v2 distribution. D073's static landing at `/` and lazy
viewer at `/app/` share one mutable `site/index.html` entry and one immutable
build graph, preserving the existing conditional site-promotion transaction.
The landing reuses the app theme, a genuine reviewed-local 3-D capture and a
standalone SVG export of the viewer's regional slices. It distinguishes
task-independent Ephys Atlas measurements at channel, cluster and voxel scales,
Brain-Wide Map task-event
responses, the externally sourced Anatomy category containing AGEA, and
browser-local imports. The visible caption
identifies the illustrated feature and vintage; source maturity remains recorded
with the assets. Visits load no viewer runtime or scientific data. The landing
credits the International Brain Laboratory, the Allen CCFv3 source and paper,
and the IBL supporters listed on iblcore.org. About/credits remain on the
landing, and `/app/#help` opens the existing guide. Responsive, navigation and
isolated production-build browser tests cover these routes. The five-step
essentials tour opens automatically once per browser after the first dataset
becomes ready, remains explicitly replayable from Help, and degrades safely
when local storage is unavailable. The owner approved
the landing design, revised copy, acknowledgements and vector slices at
`a3a88cd` on 2026-09-08. Dataset, pack, catalog and site transactions have now succeeded against S3;
multipart objects above 5 GB remain unimplemented. See
[Local publisher operations](publishing/LOCAL_PUBLISHER.md).
The 2026-09-24 UI changes are live as site build
`dd84910e44def90bea41660bc7e554e2`; the site-only publication left the catalog
and scientific artifacts unchanged. See the
[deployment record](publishing/SITE_UI_DEPLOYMENT_20260924.md).
Public reads remain static and unauthenticated.

D040/D059/D060/D072 select private IBL-owned S3 and the existing CloudFront
origin `ephys-atlas.iblcore.org`. D074 authorizes initial IBL review and removes
a separate staging identity as a prerequisite. Distribution `ET6VJW8JWAGVR`
now serves the live landing/viewer and five scientific datasets. The existing
OAI, origin, aliases, certificate, DNS and shared bucket settings are preserved;
only distribution routing/cache fields and exact v2 object prefixes changed.
An existing private transaction object is denied through CloudFront and public
objects remain denied through anonymous S3.

The clean-Linux releases and packs identify source commit `62199f5`; the initial
site build `9fbcf5935cfe344374f9c0c84c2f35b8` identifies `db87240`. The latter
bundles hash-verified atlas region metadata and removes automatic speculative
volume pack requests. Full `just check` and CI pass. Live Chromium workflows
pass; Firefox completes the same workflows with six separately recorded
navigation cancellations and no HTTP or application errors. Native Safari on
this final origin remains unmeasured before wider promotion. Evidence:
[initial deployment](publishing/INITIAL_DEPLOYMENT_20260908.md) and
[live QA](publishing/initial-live-qa-20260908.json).

The subsequent D076 frontend update, including immediate SVG loading feedback,
is live as site build `26c142e513a9ff5ed842ecd9049e4b68` from `dd76aa5`. It restores bounded
directional volume prefetch, progressively persists all registered SVG packs,
and marks retained frames as updating during feature loads. Final Chromium and
Firefox checks pass; see the [prefetch deployment record](publishing/PREFETCH_DEPLOYMENT_20260908.md).

The D079 successors are public. Ephys Atlas edition
`ibl-review-20260917-v3` retains the existing channels/clusters and selects
regional W26 release `2026_W26-ibl-review-20260917-v2`; Anatomy edition
`ibl-review-20260917-v2` selects processed AGEA release
`agea-processed-20260917-v3`. Both are their project defaults. The former
editions/releases and Brain-Wide Map remain unchanged, and Ephys Atlas channels
remain the overall default. Production-origin Chromium and Firefox QA covers
the automatic first-visit tour and all five datasets; see the
[D079 deployment record](publishing/REGIONAL_DISTRIBUTION_DEPLOYMENT_20260917.md).
The W39 channels, volumes, edges, MERFISH and lipid releases and the
Genomics and Lipidome catalog projects followed on 2026-10-07; see the
[W39 deployment record](publishing/W39_DEPLOYMENT_20261007.md).
The W42 channels and W46 volumes and edges (D100) followed on 2026-11-15; see
the [W42/W46 deployment record](publishing/W42_W46_DEPLOYMENT_20261115.md).
Brain-Wide Map (D101) returned to the catalog on 2026-11-26; see the
[BWM restoration record](publishing/BWM_RESTORATION_DEPLOYMENT_20261126.md).
The W50 channels, volumes and edges (D107) followed on 2026-12-12, with the
volume landing (D105); see the [W50 deployment record](publishing/W50_DEPLOYMENT_20261212.md).
Q2/Q9 still govern the later paper freeze. No further administrator intervention
is needed for the approved deployment operations.

D056/D061 accept Project/Dataset/Release/Feature/View navigation, immutable
scoped project editions, curator-owned catalog promotion, explicit
edition/custom/local browser context, catalog-first exact URL resolution, and
responsive data selection refined by D063. The schema-v1 catalog/compiler cutover is
implemented across canonical and bundled schemas, Python and TypeScript
validators, publishing, synthetic Vite production, and distinct public/local
browser composition. Browser startup, Back/Forward, local inventory refresh,
and URL-v4 canonicalization now resolve that catalog to exact edition/custom/
local context before immutable release loading; unresolved published releases
are rejected. D063/D064 group project/dataset selection in Data, move rare version changes
into Data details, emphasize Feature, and place Display & parcellation alongside Data and Feature in the header (D065). The shared menus preserve atomic edition/custom/local
selection, bounded phone composition, live catalog status, and explicit
catalog/navigation recovery. No generic D056/D061 implementation slice remains.
Generic machinery may use synthetic edition values; Q9 blocks only the real paper
edition identity, scoped release mapping, defaults, aliases, and freeze
process. The binding product contract is
[`frontend/DATASET_NAVIGATION.md`](frontend/DATASET_NAVIGATION.md).

D055 accepts a distinct optional path for unlisted, expiring copies of locally
validated releases. Its first design uses anonymous browser uploads through a
separate CloudFront OAC boundary into private S3, create-only keys, supplied
checksums, a last-written completion marker, recipient-side full validation,
WAF/rate controls, Lifecycle expiry, monitoring, and a kill switch. It is not
implemented or deployed, is not private storage, and never updates the public
catalog. Q15 retains its exact operational limits and deployment values.

The committed complete development-bundle descriptor pins root manifests for
the current channel, cluster, Brain-Wide Map, volume, projection, and D042 mesh
artifacts. Its locked Python verifier checks bounded destinations, exact
identities, root bytes and hashes, full schema/pack graphs, copied provenance
inputs, and undeclared files. `just data` runs an atomic synchronizer followed
by that full validator: valid local artifacts cause no network request, while a
missing artifact with a resolved HTTPS source is downloaded into bounded
staging and installed only after encoded-byte integrity and its existing graph
validator pass. Failed staging is cleaned and accepted artifacts are left
unchanged. Each newly discovered graph layer is preflighted as a whole before
its resource requests. A repository-local advisory lock serializes cooperating
sync processes without requiring stale-lock-file recovery, while stable parent-directory
identity and directory-relative admission prevent parent swaps from redirecting
installation. A final destination check refuses a target already created by
another writer.

`just dev` and `just validate-local-full` consume the same descriptor but stay
read-only; no interactive compatibility recipes remain. Local Chromium
acceptance covers all four real datasets plus Summary, Top, Swanson, and the
optional 3-D context. The currently available graph contains 6 artifacts and
551,523,979 bytes. Every v4 origin remains explicitly unresolved,
so a fresh checkout receives actionable missing-origin errors. A new descriptor
can now pin the published production releases; the historical v4/v5 descriptors
must not be silently relabelled.
An absent optional mesh is reported but does not block launch-critical 2-D;
an invalid mesh already present fails closed.

The active v6 bundle preserves the reviewed local channels, clusters,
Brain-Wide Map, projection and native mesh while selecting the published
D079 regional W26 and processed AGEA releases. These two entries pin resolved
immutable HTTPS directories and verified root size/hash; historical descriptors
remain unchanged. The seven-artifact local v6 graph validates in full.
Volume charts now explain absent regional capability and keep every selected
region in the legend through loading, errors, zero valid voxels and absent
mapping rows. Empty selections retain the select-a-region prompt, companions
remain lazy and hemisphere changes reuse them. The AGEA averaging caveat is
preserved. Other bundle roles still require local bytes until their exact
published origins are pinned.

`just data-refresh-local` refreshes channel/cluster upstream aliases and
proceeds only when their immutable source IDs match the reviewed bundle.
`just dev-latest` combines that check with startup. New upstream bytes require
audit and selection review; Brain-Wide Map and W26 volume stay pinned.

The active v7 bundle now selects all seven W39-era production datasets and
their exact default releases, including edges, MERFISH classes and lipids.
The local catalog uses the production Ephys Atlas, Genomics and Lipidome
groups, with an independent regression check against the tracked production
snapshot. Persistent launchers must also select v7; a service still pinned to
v6 retains the older five-dataset inventory. HTTPS resource downloads run in
bounded batches of eight while graph/disk preflight, byte integrity and atomic
installation retain their existing gates. See the
[local-data runbook](data/LOCAL_DEVELOPMENT_BUNDLE.md).

## Quality gates

CI and local `just check` use Python 3.12 through committed uv locks, Node 22,
repository-document integrity checks, a strict MkDocs Material/API-reference
build, executable synthetic authoring examples, Python builder/publishing
tests, strict TypeScript, web unit/rendering tests, production build, and
Chromium Playwright. An opt-in, single-worker local-import matrix also exercises
Chromium, Firefox, and Playwright WebKit; native `safaridriver` evidence is kept
distinct from Playwright WebKit. The generated documentation site is
local/CI-only; no Pages deployment is configured. Its reader path now includes
v2-native viewer and parcellation guides, while in-app Help links to those
guides without depending on a deployed documentation origin. The deterministic
golden fixture is synthetic and test-only. Broad Firefox/Safari release QA
remains part of the final matrix under D040; the optional 3-D local matrix was
completed on 2026-08-28 and the focused native-Safari local-import matrix on
2026-08-31.
Canonical documentation screenshot pixels are checked on Linux. macOS skips
only those host-dependent comparisons while retaining semantic browser tests.
The 2026-08-31 fixture, release, bundle, mesh, corrupt-cache, and warm-state
checks are recorded in
[`REPRODUCIBILITY_INTEGRITY_EVIDENCE.md`](REPRODUCIBILITY_INTEGRITY_EVIDENCE.md).

## Remaining launch sequence

1. Before wider promotion, complete the remaining general browser matrix,
   including native Safari and any compound launch-readiness gaps.
2. Treat Q2/Q9 as a separate paper freeze: select and publish its exact release
   set without changing the already exposed initial edition mappings.

The executable order and stop conditions live in
[`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md). Launch readiness remains
defined only by [`LAUNCH_SPEC.md`](LAUNCH_SPEC.md).

## Top-bar presentation

The grouped Data chooser, prominent searchable Feature, and workspace Display &
parcellation are implemented. D064 removes Release from the header. Data details
shows exact version identity and provenance, with a version picker only when
alternatives exist, a named snapshot return, and a current-dataset default action
where applicable. Data retains development/legacy/local status and navigation
recovery. Exact URLs, immutable mappings, and dataset-switch behavior continue
to use D061; Q9 configuration is unchanged.

Validation: `just check` passes on macOS (132 semantic browser tests; canonical
pixel comparisons skip on this host). The reviewed four-dataset local bundle
also passes `just validate-local-full` without browser errors. The manual
Documentation screenshots workflow provides Linux-generated, rechecked pixels
for review from macOS.

## Frontend lifecycle refactoring (2026-10-05)

Download operations and retained slice/static status now have dedicated UI
controllers using the shared `OperationStatus` presentation. Typed requested
and displayed identities replace shell-local string keys and status tokens.
The viewport boundary, scientific navigation, retained content, and delayed
slice feedback remain intact. An earlier download cannot close a newly reopened
dialog.

Catalog refreshes are guarded in both the session and app navigation callers.
Superseded foreground feature loads are cancelled through repository signals;
generation checks still reject obsolete payloads. Startup and teardown are
idempotent, and late results cannot revive a stopped app. Shared manifest/region
work and in-progress IndexedDB/digest operations remain bounded cancellation
limits. Regression coverage includes reversed catalog results, stop during
startup, feature cancellation, and retained-status retries/disposal. See the
[updated lifecycle audit](FRONTEND_LIFECYCLE_AUDIT.md) for evidence and remaining
refactoring candidates.

## Semantic refactoring pass (2026-10-05)

The shell delegates local-data dialogs and panel layout to dedicated controllers.
Regional summary, distribution, and comparison rendering have separate modules
and comparison styles. HTTP and local volume loading share one materializer;
local byte integrity/bounded decoding are separate from release-graph checks.
Registered volume placement and pixel coloring are pure rendering modules,
while retained viewports keep scheduling and layer coordination.

Development-bundle parsing, pinned acquisition, and graph validation are
separate implementation modules. The volume builder separates explicit
geometry/configuration, deterministic writing, and snapshot ingestion. Python
and TypeScript schema-v1 semantic checks are organized by contract family and
retain the same entry points and shared parity corpus. Public authoring retains
its model API and atomic ZIP transaction with an internal release serializer.
Publishing catalog compilation/promotion is separated from upload management,
with existing locks, facade APIs, and catalog-first recovery ordering intact.

The original application browser suite's 44 test titles and bodies are preserved
across five behavior-focused suites. New regressions cover volume materializer
locations/signals/integrity descriptors, active panel-drag disposal, and recovery
after private edition-history failure. Scientific selections, release schemas,
geometry, and reviewed pixels are unchanged. Exact public-authoring ZIP fixture
regeneration and the full local gate validate serialization and browser parity.

## Region selection (2026-10-05)

D082 is implemented across the Regions list, linked slices, Top/Swanson and
optional 3-D. D084 makes non-leaf rows in Regions expand/collapse on click or
Enter/Space; leaf status is independent of search or collapsed branches, and
value rankings contain only current-parcellation leaves. Hierarchy containers
are active navigation controls. Leaf and brain-view plain clicks replace
selection when clicking an unselected region; clicking a selected region
deselects it. Ctrl/Cmd-click toggles membership.
The Regions pane includes a session-only Select multiple control for touch and
keyboard use, with the same behavior across views. Enter/Space retains modifier
keys, explicit clear/remove controls remain available, and selection IDs retain
URL persistence and first-selection order. Browser regressions cover replacement,
modifier toggling, reload, keyboard activation, touch and shared view behavior.
Parent-row regressions cover expansion, modifier/multiple-mode activation,
selection preservation, search, value ordering and Beryl leaf selection. Parent
navigation does not emit the analytics exploration event.

D085/D086 add default-on, URL-persisted Auto-slice with compact target and
multiple-selection icon buttons beside fold/unfold. Hover/focus tooltips explain
state and switching; pending lookup remains accessible without a visible row.
Shift-click in projections toggles individual regions additively, alongside Ctrl/Cmd-click;
Shift-click in the Regions list retains its sibling-range behavior.
Only Regions-list selections locate the region automatically. Direct brain-view
selection preserves every slice and cancels pending list navigation without
turning off Auto-slice. List selection uses a verified native interior anchor nearest the signed mapped
region centroid, constrained by all three sparse display planes. All Beryl and
Cosmos regions have anchors; five occupied Allen regions have no display-eligible
anchor and keep slices fixed. Hierarchy-only Allen rows are unavailable.
Cancelled/stale lookups cannot move the cursor. Explicit restored URLs retain
their positions; disabling keeps slices fixed. Help, synthetic builder tests,
schema parity, integrity/cancellation unit tests and browser regressions cover
the behavior, including HATA crosshairs inside all three displayed fragments.
See [generation and evidence](rendering/REGION_NAVIGATION.md).
This is locally implemented behavior, not a deployed site update.

## Region browsing refinements (2026-10-08)

D091 is implemented locally. The landing navigation omits Explore. Shift-click
adds the inclusive visible sibling-leaf range from the most recently selected
anchor, retains that anchor for repeated ranges, and ignores different-parent
or unavailable anchors. Selection updates atomically and Auto-slice runs once
for the clicked endpoint. Existing branch navigation and selection modifiers
remain covered.

Search highlights matching acronym/name substrings and retains complete
ancestor and descendant context. Matched branches and paths to deeper matches
open automatically; other retained branches begin folded and remain manually
expandable. Search temporarily shows the anatomy hierarchy and counts direct
matches. Clearing restores the prior folding and value ordering.

Finite regional values, including zero, have 44-by-3-pixel miniature colorbars
using the active palette, effective range and color mapping, with a contrasting
vertical tick colored by the same scalar mapping. D092 reduces background ramp
opacity to 28%, with a shorter tick and subtle tick/track outlines. Rows without finite
regional values use more subdued text and explicit no-value hover messages.
Volume mode retains normal anatomy text, including hierarchy containers, during
loading and after readiness; the absence of regional summary values is expected
there and does not mark regions unavailable. Hover titles
give exact values, units and clipping. Missing
values and volume-only anatomy do not acquire invented regional statistics.
Palette, range, statistic, nonlinear and quantile changes refresh the indicators.

`just check` passed, including 215 browser tests and four canonical documentation
screenshots; focused model/colorbar tests and 34 targeted browser tests also
passed. Real W39 channels
also load through the local dev server's existing production-data proxy: a
frontal-pole search shows six direct matches within ten context rows, with
515 finite regional indicators and no browser runtime errors. These changes
have not been pushed or deployed.

## Per-view image downloads — 2026-10-13

D093 adds download icons beside maximize in the three registered views and
the active Top, Swanson or 3D context. 2D exports support standalone SVG with
vector region paths and embedded native PNG volume pixels, or flattened PNG.
3D exports a fresh transparent PNG while preserving its camera framing and
retained geometry. PNG output has a 2400-pixel longest edge. Registered
placement, flips, opacity and colors are preserved; 2D selection borders and
halos, crosshairs, transient hover effects, controls and panel backgrounds are omitted.
An optional vector colorbar is off by default. Loading/error frames cannot
export stale content. Filenames retain scientific context and native slice
identity where applicable; underlying data downloads are unchanged.

D097 replaces the modal with one-click downloads and an adjacent options arrow.
The primary action chooses SVG for regional/static maps and registered
composites, PNG for 3D and volume-only views without visible anatomy layers.
The small menu offers alternate SVG/PNG actions, brief format descriptions,
and a colorbar checkbox whose preference lasts for that control's session.

Nine focused export browser tests and the two 3D transparency tests pass.
`just check` passed on a frozen workspace snapshot with two browser workers:
235 browser tests and four canonical screenshot checks, plus Python,
TypeScript, unit/rendering, production-build and artifact-compatibility gates.
Documentation screenshots reflect the new controls. These changes are local
and have not been pushed or deployed.


## Region inspection and feature-summary layout (2026-10-13)

D099 implements the owner-reviewed inspection and feature-summary layout.
Region and voxel inspection use a separate 12rem-high Region info card above
Visualization settings, with internal scrolling. Narrow, collapsed-sidebar
and maximized layouts retain an expandable compact strip below the visible
view. Simultaneously visible views reserve strip space so hover does not
shift anatomy. Hover takes precedence over selection; pointer leave restores the
selected region or the full scrollable list of selected acronyms and values.
With no selection, the last inspected sample is explicitly labelled. Context
changes clear stale samples; touch selection supplies details without hover.

Each visible selected region has a persistent acronym on its 2-D projection,
anchored to the actual contour with collision placement, edge bounds and a
subdued leader. The sidebar hide arrow sits at its top edge. A small acronym
near the cursor accompanies hover. These annotations do not capture pointer
input and are omitted from exports.

Feature summary is a expanded-by-default full-width row beneath both context
columns and above Compare selected regions. Its header shows compact statistics;
expansion exposes the description and volume validity counts. The secondary
selector contains Top, Swanson and 3-D. Scientific values, coordinate state,
selection, distribution bins and download contracts are preserved.

Projection headers retain the action buttons' width and truncate the view title
and coordinate text when space is tight. Browser coverage checks header bounds
with multiple font metrics; scientific coordinates remain available through the
slice control's accessible value text.
This fixes the header-action overflow that failed CI for `2de28b0`; canonical
Linux documentation screenshots now reflect the bounded horizontal header.
