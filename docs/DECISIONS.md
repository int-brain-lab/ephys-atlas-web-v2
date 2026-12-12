# Decision log

Status: accepted append-only decision record with effective-status index.

Historical decision bodies below remain unchanged except for corrected
cross-references. Use this index to identify the effective scope before applying
an older decision. `Partially superseded` means the named replacement changes
only part of the body; the index states what remains effective.

| ID | Short title | Effective status | Date recorded | Effective scope or supersession |
| --- | --- | --- | --- | --- |
| D001 | Separate v2 | accepted | — | v1 separately deployable; no v2 runtime compatibility |
| D002 | Frontend stack | accepted | — | TypeScript, Vite, plain DOM |
| D003 | Launch datasets | partially superseded | — | launch scope retained; D067 activates independent AGEA work |
| D004 | Descriptive statistics | accepted | — | no launch inferential tests |
| D005 | Immutable releases | accepted | — | aliases remain external |
| D006 | Legacy compatibility | accepted | — | clean v2 contract and separate v1 fallback |
| D007 | Curated SVG reuse | superseded | — | D023 replaces runtime; historical evidence retained |
| D008 | Renderer-agnostic 3-D | partially superseded | — | D032 lab renderer; D037 integration; D042 geometry/LOD |
| D009 | Publishing authentication | partially superseded | — | D060 replaces the initial hosted capability service with scoped AWS credentials for a local publisher; capability auth remains available for a future hosted service |
| D010 | Canonical source vs transport | accepted | — | source and web layout remain separate |
| D011 | Dynamic feature catalog | accepted | — | manifest-driven catalog |
| D012 | Latest vs paper vintage | accepted | — | Q2 remains for paper freeze |
| D013 | Volume geometry vs layout | partially superseded | — | D031 replaces v0.1 wording; separation remains |
| D014 | `SliceRenderer` boundary | superseded | — | D031/D035 |
| D015 | Published/local parity | partially superseded | — | D031 replaces v0.1 wording; parity remains |
| D016 | Curated SVG identity/navigation | superseded | — | D023-D026/D031 runtime; pinned evidence remains |
| D017 | Single-main development | accepted | — | current workflow |
| D018 | Explicit scientific inputs | accepted | — | fail closed |
| D019 | Folded regional representation | accepted | — | current regional model |
| D020 | Channel variants/value preservation | accepted | — | Q1/Q3 authority |
| D021 | Cluster population/weighting | accepted | — | D038/D044 refine source/catalog |
| D022 | Anatomy vs feature colors | accepted | — | shared presentation |
| D023 | Generated anatomy authority | partially superseded | — | D024 pack/grid; D031 runtime compatibility |
| D024 | Bilateral 10 µm anatomy | partially superseded | — | D031/D033 runtime/URL; D034/D045 retain geometry |
| D025 | Retained SVG/indexed experiment | partially superseded | — | D026 transport; D031/D035 runtime boundary |
| D026 | Sparse indexed SVG packs | partially superseded | — | D034 projection pack replaces browser format; evidence remains |
| D027 | Layered browser/open IDs | partially superseded | — | D031 replaces v0.1 wording; boundaries remain |
| D028 | IBL visual identity | accepted | — | current brand contract |
| D029 | History checkpoints | partially superseded | — | D031/D033 migrations; history intent remains |
| D030 | Responsive comparison tray | accepted | — | current UI behavior |
| D031 | Projection/volume/schema reset | accepted | 2026-08-22 | implemented; D033-D036 refine |
| D032 | Independent 3-D lab | partially superseded | — | D037 integrates; D042 geometry/LOD |
| D033 | URL v4/workspace state | accepted | — | current URL/workspace contract |
| D034 | Projection-pack validation | accepted | — | D049 refines static inputs |
| D035 | Retained projection viewport | accepted | — | current 2-D boundary |
| D036 | Affine volume composition | accepted | — | current layering |
| D037 | 3-D sibling integration | partially superseded | — | integration retained; D070 native asset/default normal anatomy view; D042 rollback |
| D038 | Cluster/BWM source freeze | accepted | 2026-08-22 | D044 refines cluster catalog |
| D039 | Smoothing review protocol | superseded | — | D045 closes investigation |
| D040 | S3/CloudFront/browser gate | accepted | 2026-08-22 | residual inputs remain Q8 |
| D041 | 3-D scope/regeneration | partially superseded | 2026-08-22 | D042 replaces regeneration; source scope remains |
| D042 | GLB-derived 3-D resource | partially superseded | 2026-08-24 | source and immutable rollback retained; D070 selects native default |
| D043 | W26 volume geometry | accepted | 2026-08-24 | exact-source Q4 authority |
| D044 | Complete cluster catalog | partially superseded | 2026-08-24 | catalog/units retained; D046-D050 presentation |
| D045 | Retain exact 2-D geometry | accepted | 2026-08-26 | closes smoothing lane |
| D046 | Linear/log histograms | partially superseded | — | D047/D050 expand; exact binning remains |
| D047 | One value scale | partially superseded | 2026-08-26 | synchronization retained; D048/D050 refine |
| D048 | Firing-rate Log range | accepted | 2026-08-26 | exact Log choices retained by D054 |
| D049 | Legacy Top/static MIT assets | accepted | 2026-08-27 | exact hashes only |
| D050 | Scale vs distribution domain | partially superseded | — | D053 replaces compact-Full; D078 adds exact mapped volume-region curves; D081 separates color mapping from the distribution axis while retaining exact binnings and axis synchronization |
| D051 | Custom authoring/ZIP import | accepted | — | implementation pending |
| D052 | `peak_val.raw` Linear/Focused | accepted | 2026-08-29 | exact choice retained by D054 |
| D053 | Focused compact viewport | accepted | 2026-08-29 | current compact behavior |
| D054 | Complete audited distribution selections | accepted | 2026-08-29 | closes Q14; local rebuilds authorized |
| D055 | Unlisted expiring dataset shares | accepted | 2026-09-02 | optional sharing transport; separate from publication |
| D056 | Project/dataset/release navigation | partially superseded | 2026-09-02 | hierarchy retained; D061 fixes edition identity, authority and context; D063 refines presentation and control labels |
| D057 | Preferred palettes and explicit diverging centers | partially superseded | 2026-09-02 | release preferences and explicit centers remain; D081 defines fallback/manual palette behavior and range-only Reset; Q16 retains real-feature selections |
| D058 | Flexible multi-feature comparison | accepted | 2026-09-02 | arbitrary feature scopes, z-score comparison, and iterative Focus/Gallery/Profile UX |
| D059 | Shared S3 staging/production roots | partially superseded | 2026-09-02 | bucket roots and immutable-key policy retained; D072 confirms hostname after D071 |
| D060 | Lean AWS static hosting and local publication | partially superseded | 2026-09-02 | AWS topology and local publication retained; D072 confirms hostname after D071 |
| D061 | Curated immutable project editions | partially superseded | 2026-09-03 | identity, authority, context and resolution retained; D063 replaces wide/staged UI presentation |
| D062 | Linux canonical release environment | superseded by D088 | 2026-09-04 | Linux-only release build/preflight/publication; macOS preview-only |
| D063 | Data chooser and exploration-first header | partially superseded | 2026-09-05 | D064 moves version selection into Data details; D065 moves display into the header; grouped Data and prominent Feature retained |
| D064 | Put rare version changes in Data details | accepted | 2026-09-05 | removes header Release and user-facing edition modes; preserves exact scientific navigation |
| D065 | Compact display control in the header | accepted | 2026-09-05 | Display & parcellation shares the desktop Data/Feature row; removes workspace control row |
| D066 | Native 3-D component candidate | partially superseded | 2026-09-06 | source-preservation rules retained; D070 accepts candidate |
| D067 | Full AGEA catalog and bundled metadata direction | accepted | 2026-09-06 | independent single-experiment browsing; source audit and transport evidence precede schema integration |
| D068 | Intact 3-D components with side-specific presentation | accepted | 2026-09-06 | shared-edge connectivity; original-ML colors/picks; D070 resolves Q18 assignments/boundary |
| D069 | AGEA original-value local integration preview | partially superseded | 2026-09-07 | original-value recipe and provisional registration retained; D074 authorizes initial website deployment |
| D070 | Accept native 3-D anatomy and OIT | accepted | 2026-09-07 | closes Q18; native default, exact reviewed movements/boundary; D042 rollback; additional 3-D Firefox/Safari review waived |
| D071 | International Brain Laboratory production hostname | superseded | 2026-09-07 | D072 restores ephys-atlas.iblcore.org |
| D072 | Confirm iblcore.org with Cloudflare DNS | accepted | 2026-09-07 | production hostname ephys-atlas.iblcore.org; Cloudflare DNS, existing AWS delivery model retained |
| D073 | Landing page and viewer routes | accepted | 2026-09-08 | lightweight themed landing at `/`, viewer at `/app/`; integrated about/credits and existing user guide; no separate help/about/docs launch pages |
| D074 | Authorize initial atlas deployment | partially superseded | 2026-09-08 | completed initial deployment retained; D077 selects the processed AGEA successor candidate |
| D075 | Select production W26 volume transport | accepted | 2026-09-08 | owner retains depth-four orthogonal slice packs; real CloudFront slider matrix and all-feature correctness pass; preserve D043 and build a new production release |
| D076 | Progressive slice prefetch and updating feedback | accepted | 2026-09-08 | foreground rendering takes priority; progressively cache all registered SVG packs, bound directional volume prefetch to the active feature, retain explicitly updating pixels until replacement is ready |
| D077 | Select processed AGEA successor | accepted | 2026-09-17 | exact upstream processed bytes; nonzero-label validity; original release retained; D079 later authorizes publication |
| D078 | Exact mapped volume-region distributions | accepted | 2026-09-17 | Allen/Beryl/Cosmos; mutually exclusive mappings; lateralized storage; bilateral default; source AGEA labels accepted; D079 later authorizes publication |
| D079 | Publish D078 AGEA and W26 successors | accepted | 2026-09-17 | clean-Linux-main rebuilds; preserve existing releases; add immutable editions; deploy compatible site before catalog promotion |
| D080 | Berlin as the neutral Auto palette | partially superseded | 2026-09-24 | D081 classifies Berlin as diverging and limits its Auto fallback to representations with a finite declared center; manual Berlin remains available without one; Q16 unchanged |
| D081 | Separate color mapping from distribution scale | accepted | 2026-09-29 | Auto precedence, manual palette persistence, range-only Reset, and URL-persisted pseudo-log color mapping; exact histograms remain on their distribution axis; supersedes conflicting D050/D057/D080 presentation rules; D087 adds quantile color mappings |
| D082 | Replace region selection on plain click | partially superseded | 2026-10-05 | Ctrl/Cmd-click toggles membership; session-only Select multiple retained; D084 makes non-leaf tree rows expand/collapse |
| D083 | Conservative Umami analytics | accepted | 2026-10-05 | one manual pageview plus six once-per-document capability events; production-only, sanitized metadata and no custom properties |
| D084 | Parent rows navigate the region tree | accepted | 2026-10-05 | click and Enter/Space expand/collapse non-leaves; leaves retain selection; value rankings contain current-parcellation leaves |
| D085 | Optional automatic region slice navigation | partially superseded | 2026-10-05 | default-on URL-persisted Auto-slice; D086 replaces nearest-plane search and checkbox; manual movement cancels lookup |
| D086 | Compact region controls and interior Auto-slice | accepted | 2026-10-05 | icon toggles with tooltips; pinned native interior anchors nearest signed mapped centroids, gated against sparse display coverage |
| D090 | MERFISH class and lipid volume releases | accepted | 2026-10-07 | Owner-approved production releases of denoised MERFISH classes and the Lipid Brain Atlas, neutral Linear/Full display, pinned to clean iblatlas main 3b4a73f; genomics and lipidome projects |
| D089 | W39 channel, volume and edges release selections | accepted | 2026-10-07 | Owner-approved production selections for the W39 channels (denoised-only), volumes and edges; W32 display carried over only where comparable; six W32 features dropped upstream |
| D088 | Relax D062: macOS or Linux release hosts | accepted | 2026-10-07 | Owner direction: preflight no longer requires Linux; provenance must still match the publishing host, main must be clean and commit-exact |
| D087 | Quantile color mappings | accepted | 2026-10-01 | Quantile uniform and Quantile Gaussian join D081's color mapping; browser-derived rank maps from the colored regional statistic or valid-voxel binnings; histograms, axis, and release bytes unchanged |
| D091 | Contextual region search and sibling range selection | accepted | 2026-10-08 | owner-approved Shift-click sibling ranges, minimal expanded search hierarchy, read-only regional colorbars, and removal of the landing Explore link |
| D092 | Subdued regional value indicators | accepted | 2026-10-08 | smaller faded ramps, ticks colored by the feature mapping, and more subdued no-value rows; refines D091 visuals |
| D093 | Transparent per-view image downloads | accepted | 2026-10-13 | standalone SVG vectors with embedded native PNG volume layers; transparent PNG for 2D/3D; fixed 2400-pixel longest edge, no crosshair or hover, optional colorbar |
| D094 | Restore Brain-Wide Map discovery | accepted | 2026-10-13 | restore the existing BWM project, edition and immutable release removed by 8cedce8; preserve W39, Genomics, Lipidome and current defaults; production promotion remains separate |
| D096 | Reject unintended catalog removals | accepted | 2026-10-13 | preserve exposed projects, datasets, releases and editions by default; intentional retirement requires exact baseline hash, removal inventory, reason and decision; independent production inventory QA |
| D097 | One-click image downloads and format menu | accepted | 2026-10-13 | primary button downloads immediately; adjacent arrow exposes colorbar and alternate SVG/PNG actions with brief descriptions; refines D093 interaction |
| D098 | Omit selection borders from 2D downloads | accepted | 2026-10-13 | exported SVG/PNG omit selected-region strokes and halos; normal anatomy boundaries, feature colors and live selection remain; refines D093 |
| D099 | Docked region inspection and compact feature summary | accepted | 2026-10-13 | fixed right-side inspection; expandable below-view fallback for narrow, collapsed and maximized layouts; full-width Summary row; persistent selection labels and discreet cursor acronyms |
| D100 | W42 channel and W46 volume and edges release selections | partially superseded | 2026-11-13 | W42 channels denoised-only with the D089 display; W46 volume from `ea-encoder-channel` 0.0.1 and its edges with unchanged display and geometry; unpromoted 2026-11-04 releases deleted; D101 reverses its Brain-Wide Map exclusion |
| D101 | Restore Brain-Wide Map after D100 | accepted | 2026-11-26 | restore the D094 BWM project, edition and immutable release on top of the live W42/W46 catalog; all other projects, releases and defaults unchanged; production promotion remains separate |
| D102 | Region-pair crossplot z-scores against the full observation population | accepted | 2026-11-26 | crossplot axes z-scored by the release `global` mean and population SD (pooled from regional rows if absent); SEM from sample SD; undefined d ranked last; Q17 stays open for the comparison workspace |
| D103 | ElectRA product branding | accepted | 2026-11-25 | ElectRA means Electrophysiology Reference Atlas; rename website presentation and paper videos, keep descriptive dataset names and stable scientific identities |
| D104 | electra.iblcore.org primary hostname | accepted | 2026-12-09 | electra.iblcore.org is the primary site; ephys-atlas.iblcore.org pages redirect permanently; data URLs remain valid on both hosts |
| D105 | Land on the encoding volumes | accepted | 2026-12-09 | Ephys Atlas default dataset becomes `ephys_atlas_volumes` in the volume representation; site `default_view` names its representation explicitly; live catalog default changes at the next catalog promotion |
| D106 | Symmetric Auto range about a declared diverging center | accepted | 2026-12-09 | data-derived Auto ranges widen to center ± max distance when a release declares `diverging_center`; manual and release-declared ranges stay verbatim; Q16 records `polarity` and `slowness_s_per_m` (Berlin, center 0) as the owner selection for the next channel and volume releases |
| D107 | W50 channel, volume and edges release selections | accepted | 2026-12-12 | W50 channels, volumes and edges from the public bucket; the W42/W46 displays plus Berlin, center 0, for `polarity` and `slowness_s_per_m` in channels and volumes; edges range re-measured on W50; schema validator requires a center for Berlin as for coolwarm; closes Q16 |

## D001 — Separate v2

Build v2 in this repository independently of the legacy `int-brain-lab/ephys-atlas-web`. Keep v1 deployable as fallback through launch.

## D002 — Frontend stack

Use TypeScript + Vite with plain web-platform UI code. Do not use React or another frontend framework by default.

## D003 — Launch dataset scope

Launch-critical: `ephys_atlas_channels`, `ephys_atlas_clusters`, `ephys_atlas_volumes`, `brainwide_map`, and `local`.

AGEA, MERFISH, and large point datasets can follow after launch.

## D004 — Statistics

Launch supports descriptive/basic statistics and visual comparison only. No inferential statistical tests are required. The design should permit more advanced tests later.

## D005 — Releases

Published dataset releases are immutable. Mutable aliases such as `latest` may point to an immutable release. The paper-facing default should resolve to an immutable publication snapshot.

## D006 — Legacy compatibility

Backward compatibility with old custom buckets/URLs is low priority because the existing site has had very limited use. Prefer a clean v2 contract. Keep v1 online temporarily rather than compromising v2 architecture.

## D007 — SVG slices

Reuse existing curated SVG assets where practical. Their manually tuned alignment is acceptable for display; document calibration explicitly and avoid treating it as canonical geometry.

## D008 — 3D

3D technology is undecided and explicitly renderer-agnostic. Datoviz is one candidate, not a requirement. 3D is lower priority than the regional/volume viewer and data pipeline.

Refined by D032 for the approved independent lab: Three.js WebGL2 is selected
for that prototype while the application-facing contract remains
renderer-agnostic.

## D009 — Publishing auth

Retain a capability-based publishing model for launch rather than introducing full user accounts/OAuth. Existing v1 auth should be studied and modernized rather than copied blindly.

## D010 — Canonical S3 sources versus browser transport

Treat the current `ea_active` S3 products as canonical scientific inputs for Ephys Atlas channel features and encoding volumes. Prefer direct HTTP/object-store consumption when the canonical object format meets browser performance, CORS, and access requirements. Do not require the browser to consume a canonical object directly if its physical layout causes excessive download, decode, or memory cost; in that case, derive a deterministic web-optimized representation with explicit provenance back to the pinned source object.

## D011 — Dynamic feature catalog

Do not hard-code the Ephys Atlas feature list into the frontend. The list may change with a new vintage before submission, so feature discovery, metadata, ordering, and availability must come from the dataset/release manifest or equivalent catalog.

## D012 — Development latest versus paper vintage

Development and staging may follow the latest available `ea_active` vintage. The paper-facing production release must pin an exact immutable source vintage and record it in provenance metadata.

## D013 — Volume geometry versus physical layout

Schema v0.1 keeps scientific volume geometry, dtype, axis order, and affine metadata independent of the browser storage layout. A volume release declares a physical `layout`; `chunks3d` is the current deterministic builder/reference layout and `orthogonal_slice_packs` is an allowed browser-optimized layout. Do not freeze 3-D chunks as the only launch transport until real-data browser benchmarks meet the rendering budgets.

## D014 — Frontend renderer boundary

The frontend-owned `SliceRenderer` / `SliceRenderModel` interface is the application boundary. SVG, volume, Canvas2D, and future 3-D implementations live below that facade. The lower-level rendering workstream must not introduce a competing application state or renderer facade.

Superseded by D031 for 2-D rendering and D032 for the higher-level 3-D
workspace seam. `SliceRenderer` is not a future 3-D integration boundary.

## D015 — One dataset contract for published and local data

Published HTTP releases and browser-imported local releases use the same schema-v0.1 manifest, feature metadata, regional binary arrays, statistics, and volume descriptors. Local storage changes transport only; it does not define a second scientific data format.

## D016 — Curated SVG identity versus navigation sampling

Treat the five deployed v1 curated SVG-fragment bundles as immutable display assets whose exact byte sizes, SHA-256 hashes, path counts, entry counts, and index coverage are pinned in the v2 repository. The orthogonal SVG bundles contain even indices only and therefore represent a display-downsampled anatomical layer. Preserve the full 10 um regional navigation/coordinate domains independently; the renderer may select the nearest curated display slice without changing URL state, scientific coordinates, or linked-guide state. Publish the exact pinned bytes into an immutable v2 asset location rather than regenerating them.

## D017 — Single-main development after integration

The parallel exploration phase is over. `main` is the sole active product-development branch and durable source of truth. Routine data, viewer, rendering, publishing, documentation, and release work proceeds sequentially on `main` with CI/`just check` as the integration gate. Do not maintain persistent `work/*` or `agent/*` product branches or require pull requests for this project's routine workflow unless the repository owner explicitly changes this policy.

## D018 — Scientific release choices are explicit inputs

Dataset builders must not inherit scientifically material defaults when those defaults could change the meaning or reproducibility of a release. In particular, raw versus denoised channel features, source vintage, population/QC recipe, paper-snapshot status, and authoritative volume geometry are explicit release inputs/metadata. If an authoritative choice is unresolved, test the machinery with synthetic/pinned fixtures and block the scientific production release rather than guessing.

## D019 — Left-hemisphere regional representation

Match the deployed atlas product by showing a canonical left-hemisphere
regional representation. Fold bilateral source atlas IDs with `-abs(id)` before
aggregation. This is a folded bilateral summary, not a claim that observations
were acquired only in the left hemisphere. Scientific payloads, selection, and
URLs use atlas IDs; the legacy SVG renderer alone translates those IDs to
BrainRegions row indices.

## D020 — Channel variants and value preservation

Publish raw and denoised channel values as distinctly identified feature
variants in one immutable release. Use the `inside` source population, exclude
non-finite observations per feature, and apply no additional physiological QC,
clipping, or silent alpha outlier replacement. Preserve source values and use
robust display ranges rather than mutating observations.

## D021 — Cluster population and weighting

Cluster regional features use all rows of `clusters.table.pqt`, not the
good-cluster subset. Every finite cluster contributes equal weight to its
left-folded region; there is no insertion balancing or hidden unit-QC filter.
The project/source snapshot and feature catalog remain explicit production
inputs and must not be defaulted by the builder.

## D022 — Atlas identity colors versus feature colors

Treat Allen ontology identity and scientific feature encoding as two explicit,
URL-persisted region-fill modes. `Allen anatomy` uses RGB, names, hierarchy, and
stable atlas IDs from the pinned `iblatlas` ontology metadata. `Feature values`
uses the selected statistic, colormap, scale, and range. Geometry providers do
not own this choice, and selection/hover styling remains independent of both.

The legacy SVG BrainRegions row crosswalk is a versioned display-domain input,
not the authority for names or colors. See
`docs/frontend/ALLEN_REGION_METADATA.md`.

## D023 — Registered generated anatomy is the runtime authority

Supersede D007 and D016 for the v2 runtime. Use immutable
`anatomy-pack-v1` geometry recomputed from the pinned Allen CCFv3 25 µm
annotation and LUT, restricted to the physical left hemisphere. Paths carry
negative signed Allen/Beryl/Cosmos atlas IDs directly. The native 25 µm grid
and declared row-major `[slice,u,v] -> [ml,ap,dv]` affines are authoritative for
slice coordinates and cross-projection guides. URL v2 stores native indices;
v1 10 µm links migrate by world coordinate.

The accepted pack is
`allen-ccfv3-25um-left-t15-4a565958b938`, generated at 15 µm GEOS coverage
simplification tolerance from clean commit `d5d60ca`. It passed complete-corpus
topology and source-voxel coverage gates with minimum eligible-region IoU 1.0
and a conservative 3.125 µm boundary-error upper bound. The legacy renderer
remains modular source code and the pinned v1 bundles remain documented, but
neither is active or fetched by default. Reversion is a normal code/config
revert, not a user-facing provider switch.

## D024 — Bilateral 10 µm anatomy and bounded navigation work

Supersede D023's active pack and navigation grid with the exact bilateral
`anatomy-pack-v2` artifact
`allen-ccfv3-10um-bilateral-exact-599b5e0bbab1`. URL v3 and the linked cursor
use its native 10 µm affines; URL v1 10 µm and URL v2 25 µm links migrate by
world coordinate. The signed atlas IDs preserve physical left and right
hemispheres while folded regional feature values continue to color the left
hemisphere and use ontology color as the right reference.

Ordinary navigation must keep work proportional to the interaction. Initial
display fetches only the three visible depth-16 packs. Wheel events are
coalesced to animation frames, unchanged projections update guides without
reloading or restyling geometry, URL writes are deferred during navigation,
and idle prefetch loads at most one pack in the active direction. Decoded
anatomy packs use a byte-bounded LRU; immutable pack URLs use browser caching.

## D025 — Retained SVG navigation and indexed-fragment experiment

Keep SVG as the regional anatomy representation. Preserve exact native 10 µm
indices in application state, URLs, coordinates, and linked guides, but make a
wheel navigation step four slices (40 µm); interactive display cadence need not
materialize every scientific index crossed by an input burst.

The active renderer retains up to eight parsed slice `<g>` layers per view and
reuses both their DOM nodes and region-path indexes on a warm revisit. Geometry
requests use a latest-only scheduler with at most one request in flight and no
artificial minimum start interval; superseded requests that have not started do
no source or DOM work. Picking, selection, coloring, and guide synchronization
remain within the existing `SliceRenderer` boundary and continue to use stable
SVG region attributes. A controlled browser benchmark showed that the former
40 ms interval delayed already-decoded and retained navigation enough to cap it
at roughly 25–30 frames per second.

Fetch and compressed-byte SHA verification remain in the anatomy source. A
persistent module worker receives the verified buffer by transfer and performs
gzip decompression, UTF-8 decoding, JSON parsing, and structural/affine
validation. The decoded pack is returned to the source's existing byte-bounded
LRU, so transport and worker details remain below `SliceRenderer`.

Prototype an indexed binary transport containing a fixed little-endian header,
projection/pack identity, fixed-width slice entries, and concatenated UTF-8 SVG
fragments. This format is experimental and is not an active anatomy-pack or
schema contract yet. Production adoption requires a complete-corpus builder,
manifest/SHA integration, worker/browser timing, memory measurements, and the
existing anatomy topology and coverage gates.

## D026 — Sparse indexed SVG anatomy display packs

Accept the indexed SVG transport from D025 as `anatomy-pack-v3`. SVG remains
the regional display and interaction representation. The canonical validated
`anatomy-pack-v2` remains the scientific parent: v3 copies selected SVG
fragments byte-for-byte and records the parent manifest SHA-256, source,
provenance, validation, and synchronization sentinels.

Application state, URL state, cursor coordinates, guides, and projection
affines remain on the exact native 10 µm grid. Interactive anatomy is a
separate explicit inventory sampled every 80 µm. Its lattice is anchored at
the native plane nearest fixed-axis world coordinate zero, so the inventory is
deterministic and aligned across rebuilds. Slider controls operate over display
ordinals and map them back to native indices before changing application state,
but the UI presents and announces the scientifically meaningful calibrated
ML/AP/DV coordinate rather than the implementation ordinal. Exact native
indices loaded from URLs resolve to the nearest displayed plane for geometry
only, with the lower native index winning a tie.

Use depth-eight gzip-compressed ISVG packs. Fetch and compressed-byte SHA
verification stay in the browser source. A persistent module worker owns a
byte-bounded LRU of decompressed indexed packs and sends only the requested
UTF-8 SVG fragment to the main thread. Worker eviction is reported to the
source so residency cannot become stale. The immutable v2 corpus remains the
fallback and derivation authority; v3 changes display sampling and transport,
not atlas geometry or scientific calibration.

## D027 — Layered browser responsibilities and open dataset identity

Organize browser dependencies inward around stable product concepts:

- `core` contains transport-, DOM-, and renderer-independent primitives;
- `domain` contains typed application state, actions, and reducers;
- `application` owns asynchronous dataset/release/feature workflows and stale
  work cancellation without depending on concrete UI or renderers;
- `data` owns release contracts, validation, transport-neutral
  materialization, caching, and resource adapters;
- `rendering` and `ui` remain outer implementations composed by the
  application root.

Dataset identifiers are opaque published identifiers at runtime, not a closed
frontend enum. The launch dataset list remains explicit product configuration,
while catalogs and manifests drive available releases, features,
representations, and parcellations.

HTTP and local/IndexedDB sources share format-level materializers through a
small resource-reader boundary. Transport adapters locate and read resources;
they do not duplicate schema-v0.1 regional or volume semantics. Preserve these
boundaries with focused dependency and cross-language contract tests rather
than a dependency-injection framework or a second scientific schema.

## D028 — IBL Core visual identity

Use the official 2026 IBL Core identity for the viewer. Vendor the complete
colored-negative SVG lockup from `iblcore.org` without editing its internal
geometry, colors, gradient, or proportions. Present it with the required clear
space on the viewer's dark header without a separate background block. Keep the
adjacent product name as accessible HTML rather than modifying the lockup.

Expose the institutional blue `#004D89`, cyan `#009FD7`, and magenta `#CE2C97`
as explicit brand tokens. Cyan is the primary interface accent, while magenta
is reserved for restrained brand emphasis. Branding must not override Allen
ontology identity colors, scientific feature colormaps, or categorical
selection identity colors governed by D022. Prefer Ubuntu Sans Condensed for
brand typography when an approved local font is available; do not introduce a
runtime font-CDN dependency.

See `docs/frontend/BRAND_IDENTITY.md` for the asset identity and usage rules.

## D029 — Browser history records scientific context checkpoints

Keep the versioned URL as the authoritative shareable view state, but do not
treat browser history as a general application undo stack. Explicit
user-committed dataset/release, feature, representation, and parcellation
changes create history entries. Cursor/slice navigation, region selection and
ordering, and color/statistic refinements replace the current entry. Runtime
loading state and local interface preferences do not write URL state.

View actions carry explicit history intent so an asynchronous derived change,
such as selecting the first valid feature after opening a dataset, can replace
the user-created dataset checkpoint rather than adding a second entry. A
context checkpoint first flushes pending debounced navigation into the prior
entry. Startup normalization and v1/v2 migration replace the current entry;
`popstate` hydrates the complete view without echoing another write. Back and
Forward therefore traverse meaningful scientific contexts while every current
URL remains reloadable and shareable.

## D030 — Selected-region comparison is a responsive tray

Present selected-region comparison as a nonmodal tray anchored above its
persistent launcher on desktop and tablet. Comparison is part of atlas
exploration rather than a blocking task: the region browser and scientific
views remain available, the workspace does not resize, and global shortcuts
remain active. Make the overlay state explicit through a distinct elevated
surface, accented top edge, selected-region count, short slide-up transition,
and visible minimize control. Preserve Escape dismissal and launcher focus
restoration.

On phones, present the same content as a modal bottom sheet with a backdrop,
because the reduced viewport cannot support simultaneous comparison and atlas
interaction reliably. Keep comparison data, export behavior, and selection
state identical across presentations.

## D031 — Pre-launch projection, volume, and schema reset

Use the repository's pre-alpha status to make one breaking architectural
cutover before production volume releases. There is no requirement to retain
runtime readers, validators, adapters, fixtures, or URL migrations for the
current schema v0.1, anatomy pack versions, legacy curated host, or pre-cutover
URL encodings. Update every producer and consumer coherently, regenerate
development/synthetic releases, and delete the superseded paths rather than
maintaining adapters.

Replace D014's `SliceRenderer` boundary with a retained layered 2-D projection
viewport. Coronal, sagittal, and horizontal are registered slice stacks that
can compose scalar-volume Canvas, regional-anatomy SVG, selection/hover, and
guide layers. Top and Swanson are static regional maps using the same SVG
presentation and interaction implementation without an affine, slice control,
crosshair, or volume capability. A projection registry and declared
capabilities drive desktop, secondary-slot, responsive, and focus behavior;
`SliceAxis` remains limited to the three scientific orthogonal axes.

One ML/AP/DV world cursor remains authoritative. Registered anatomy and volume
layers independently map it through their own declared transforms; an anatomy
slice index or display calibration must never stand in for volume geometry.
Volume transport remains independent from scientific geometry and is still
selected only by Q5 evidence. D043 supplies the exact-source W26 production
affine and outside/missing-value semantics.

Separate coordinate identity into `reference_space_id`, grid identity, and
asset/pack identity. Only an exact reference-space match permits compositing;
grids may differ in resolution, shape, and affine, and pack identity is never
scientific evidence. The launch affine profile is an axis-aligned signed
permutation with a homogeneous `[0, 0, 0, 1]` row, exactly one finite nonzero
spatial coefficient per row and column, integer indices at voxel centers, and
half-index voxel-edge extents. Validate or derive its inverse rather than
trusting two unrelated matrices.

Adopt one schema v1 for builders, browser HTTP/local data, publishing,
fixtures, and downloads. Retain the sound v0.1 concepts—dynamic feature
catalogs, independent representations, provenance, typed binary data, and
storage-neutral volume geometry—while making imminent volume requirements
strict: dedicated volume summary metadata, immutable encoded-resource indexes,
machine-readable validity/outside semantics, supported dtype/axis contracts,
and honest affine validation. Do not redesign transports without benchmark
evidence.

Expose all five 2-D views through one logical `atlas-projection-pack-v1`.
Registered orthogonal geometry retains the validated bilateral 10 um parent,
affines, sparse display evidence, hashes, and topology/coverage gates. Top and
Swanson use exact pinned curated source bytes with distinct provenance and are
normalized to the same Allen/Beryl/Cosmos path-identity contract at build time.
Validated older anatomy artifacts may remain as immutable reproducibility/build
evidence but are not supported browser formats after cutover.

Represent Top and Swanson as affine-free, deterministic gzip-compressed UTF-8
SVG fragment resources, not slice entries. Both use the legacy source view box
`60 20 340 300`; neither has a slice index or `world_coordinate_um`. Persist
workspace composition as three independent states: selected secondary tab,
active compact view, and maximized view.

Verify served bytes before decoding or persistent cache admission. Evict and
retry an invalid cached response, and key decoded resources by SHA-256 plus the
decoding contract so equal relative paths in different releases cannot alias.

This decision supersedes D014; the schema-version-specific parts of D013,
D015, and D027; the runtime compatibility/fallback portions of D023-D026; and
the URL-migration requirement in D029. Their scientific provenance,
immutability, coordinate, performance, public/local parity, and history-intent
principles remain in force. The complete execution and test plan is
`docs/rendering/PROJECTION_VOLUME_CUTOVER_PLAN.md`.

## D032 — Independent 3-D brain-mesh lab and web asset direction

Permit the brain-region 3-D view to iterate concurrently with D031 as an
isolated, non-production lab. Use a short-lived worktree and standalone Vite
entry, keep the lab outside `AtlasApp` and the 2-D projection viewport, and land
small reviewed green commits on `main`. Integration occurs only through the
higher-level `scene-3d` workspace-view discriminant, shared coordinate-space
identity, and regional presentation inputs. `ProjectionRegistry` remains a
2-D registry. This refines D008 without making 3-D launch-critical.

Use Three.js `WebGLRenderer`/WebGL2 for the first lab. This selects a low-risk
prototype implementation, not a renderer-specific application model; Datoviz
or WebGPU may be benchmarked later behind the same inputs. Do not extend or
embed the legacy Unity runtime.

Derive an immutable `atlas-mesh-pack-v1` from the pinned public IBL
`atlas/meshes.glb`, recording exact bytes/hash and validating identity,
coordinates, hemispheres, centroids, colors, and coverage against the canonical
bilateral 10 um Allen annotation/LUT. Split hemispheres offline using the
canonical grid boundary. Preserve signed Allen presentation IDs and
Allen/Beryl/Cosmos mappings; do not copy the hard-coded 25 um midline workaround
from `ibl-datoviz`.

The default web asset is deliberately lossy and screen-oriented: per-region
triangle decimation with small-region retention, 14-bit position and 8-bit
normal quantization, meshopt GPU-buffer compression, then deterministic gzip.
Keep one conservative default LOD and one optional higher LOD. Merge geometry
into a few chunks with per-vertex regional feature IDs; do not bake colors or
ship one request/draw call per region. Region colors, visibility, selection,
hover, bilateral feature/anatomy presentation, and explode vectors remain
dynamic.

Define genuine radial explode from canonical annotation centroids:
`translation = explode * (region_centroid - whole_brain_centroid)`, with
`explode` in `[0, 1]`. This deliberately differs from Unity's ten manually
placed Cosmos-parent vectors. Mapping changes do not change fine geometry or
require a download.

Load a tiny manifest first, then one union default-LOD resource when 3-D opens;
an optional low-priority prefetch may run only after critical 2-D work and must
respect reduced-data/network signals. Load the higher LOD as one second
immutable resource only on sustained or maximized use and swap atomically.
Verify served bytes before decode/persistent caching. Do not use hundreds of
region requests, and do not ship the full-resolution source GLB initially.

Future volume rendering is a separate asset and renderer workstream. It may
share coordinate-space identity and a global download/cache budget but does not
change this mesh transport decision. Evidence, measured budgets, and promotion
gates are in `docs/rendering/3D_EVALUATION.md`; final production promotion and
LOD acceptance remain Q12.

## D033 — URL v4 and independent workspace state

Implement D031's pre-launch URL reset as one v4 codec. Persist the ML/AP/DV
world cursor directly and derive native anatomy indices, sparse display
ordinals, coordinates, guides, and renderer compatibility inputs. Do not store
an independently mutable slice triple.

Keep `secondaryTab`, `activeCompactView`, and `maximizedView` as three distinct
typed state dimensions. A secondary tab is content within the secondary slot;
the secondary slot is a workspace view; maximization does not change either
selection. The enabled projection registry initially contains only coronal,
sagittal, and horizontal so this state refactor does not expose unfinished
Top/Swanson views.

Treat any URL version other than v4 as unsupported and reset the complete view
to current defaults before replacing the location with a canonical v4 URL. Do
not partially consume old `slices` or other stale fields, and do not retain the
v1/v2/v3 migration stack. This implements the URL portion of D031 and
supersedes D029's migration behavior and D024's URL-v3 runtime requirement.

## D034 — Projection-pack derivation and complete validation

Use `allen-ccf-2017` as the local reference-space identity and
`allen-ccf-2017-10um` as the registered grid identity for the canonical
bilateral anatomy carried into `atlas-projection-pack-v1`. These identifiers
name the already validated v2 geometry; they do not replace its source hashes,
affines, topology, coverage, or synchronization evidence. Convert the legacy
v3 display `slice_shape` height/width order explicitly to schema v1's
`[slice, u, v]` affine order and derive the inverse and voxel-edge extent from
the forward signed-permutation matrix.

Registered v1 descriptors point to gzip-compressed
`atlas-registered-svg-resource-index-v1` documents. A pack is valid only when
its manifest, three indexes, every transitive indexed-SVG/static resource,
decoded inventories, and exact declared file graph validate together.
Top/Swanson normalization accepts paths only and resolves every mapping class
suffix through the pinned catalog's complete common BrainRegions `idx` domain,
then through its explicit signed Allen/Beryl/Cosmos `mapped_atlas_ids`; do not
use reduced-mapping array positions or assume the source row is itself a
reduced-mapping member. Production mode requires exact pinned source bytes and
the D049 hash-bound MIT notice; synthetic mode remains clearly test-only and is
not a scientific release.

## D035 — Atomic retained projection-viewport boundary

Replace the application-level `SliceRenderer` and hybrid switch atomically
with one `ProjectionViewportFactory` and one retained `ProjectionViewport` per
registered frame. A viewport owns a stable scalar Canvas, regional SVG, guide,
interaction, and error layer stack. It accepts the one world cursor and derived
native slice rather than a separately mutable slice triple. Revisioned
latest-only scheduling permits at most one geometry request in flight, skips
superseded pending work, and prevents stale completions from committing.

Use `ProjectionPackSource` as the sole browser regional-geometry source. It
consumes `atlas-projection-pack-v1`, verifies immutable encoded resources
before persistent cache admission, and retains worker-owned indexed-SVG decode
and bounded parsed-layer caches. Delete legacy curated/anatomy-pack browser
readers, crosswalks, and renderer facades; keep v2/v3 artifacts only as
validated projection-pack build and reproducibility evidence.

The checked-in web fixture may combine validated registered geometry with
deterministic synthetic Top/Swanson paths so the complete graph can be tested.
Those static resources remain hidden until the shared static workspace work and
must never be described as production, scientific, or licensing evidence.

## D036 — Affine-registered volume composition preserves anatomy

Composite scalar planes only when their volume grid and the registered anatomy
projection declare the exact same `reference_space_id`; grid or asset identity
is not compatibility evidence. Perform this check before fetching plane bytes.
Map the raw plane's half-index voxel-edge corners through its
`index_to_world_um` affine and the projection's `world_to_plane_index` affine,
then place and orient a nearest-neighbor Canvas in an SVG layer sharing the
anatomy viewBox. Keep the retained regional SVG above it for outlines, guides,
picking, hover, and selection.

Load anatomy independently and preserve it with an explicit error if volume
compatibility, extent, integrity, or loading fails. The deterministic golden
volume declares a small Allen CCF 2017 subgrid so the composition machinery is
exercised, but its values remain synthetic and scientifically meaningless.

## D037 — Integrate 3-D through context content and a sibling viewport

Promote the completed brain-mesh experiment into the main application as an
optional, visibly experimental context view while production assets remain
gated by Q12. Treat the frozen experiment branch as donor evidence and rebuild
reviewed vertical slices on current `main`; do not bulk merge its stale
cutover-era application and documentation changes.

Place `brain-3d` inside the existing secondary/context slot through a
discriminated content registry. Keep the four workspace layout slots and the
2-D `ProjectionRegistry` unchanged. A retained `BrainScene3DViewport` and
factory are siblings of the retained projection viewport boundary; do not add
a combined renderer facade. `AtlasApp` remains the composition root and maps
the one dataset session, regional presentation, selection, hover, and URL store
to both boundaries.

Converge the experiment's placeholder and EAM3 lab manifests into one strict
`atlas-mesh-pack-v1` producer/validator/consumer contract before application
wiring. Load it through the existing verified immutable resource machinery,
worker decode, a byte-bounded decoded cache, and complete lifecycle disposal.
Upload merged hemisphere geometry once per LOD; mapping, color, visibility,
selection, hover, and explode must not rebuild geometry buffers or fetch bytes.

Persist optional explode and a complete renderer-neutral position/target/up
camera pose as backward-compatible URL-v4 fields. Keep LOD, loading, hover, and
GPU state runtime-only. The manifest chooses the default and optional upgrade
LOD. Volume features are anatomy-only in 3-D. Production publication, final
LOD, scientific exclusions, and removal of the experimental label remain Q12.

The complete ownership, contract, commit order, tests, stop conditions, and
donor-retirement protocol are in
`docs/rendering/3D_INTEGRATION_PLAN.md`.

## D038 — Freeze clusters from the BWM project and preserve the legacy BWM product

Use the current `ibleatools` frozen project
`ibl_neuropixel_brainwide_01` as the launch source namespace for
`ephys_atlas_clusters`. Build from every row of a content-addressed snapshot of
`cells_aggregates/clusters.table.pqt`, retaining D021's equal-cluster,
feature-wise finite population with no good-unit filter or insertion
balancing. The S3 project prefix is not an immutable release identity: the
puller must record every source object and hash and derive the release identity
from the fetched contents.

Review the 14 scalar features historically exposed by the atlas cluster path
as the initial launch-catalog candidate: `amp_max`, `amp_min`, `amp_median`,
`amp_std_dB`, `contamination`, `contamination_alt`, `drift`,
`missed_spikes_est`, `noise_cutoff`, `presence_ratio`,
`presence_ratio_std`, `slidingRP_viol`, `spike_count`, and `firing_rate`.
Before freezing that catalog, produce a source audit of column presence, dtype,
units, finite/missing counts, ranges, and distributions for human review.
Waveform, ACG, STPC, and STLFP arrays are not launch regional features.

Define the launch `brainwide_map` dataset as a faithful schema-v1 preservation
of the v1 website's five Beryl-only regional analysis families: `choice`,
`feedback`, `stimulus`, `wheel_speed`, and `wheel_velocity`. Pin and checksum
the five existing Parquet inputs and the v1 `generate.py` implementation at
commit `1d908bea095be2616a750d939d143f3b4db2a641`. Preserve the legacy feature
values and aggregation/significance semantics through equivalence fixtures;
do not silently reinterpret this snapshot as a regeneration from a newer BWM
paper release. A later scientifically refreshed BWM product requires a new
immutable release and explicit decision.

## D039 — Review smoothing against pinned anatomy images and complete metrics

The anatomy smoothing lab is a pre-release visual investigation whose output
is evidence, not an automatic production cutover. Compare every candidate with
the exact bilateral 10 um label geometry and with a separately pinned,
SHA-256-verified Allen 10 um average-template intensity volume on the same
grid. The report must offer anatomy-only, exact-over-anatomy,
candidate-over-anatomy, exact/candidate overlay, blink, side-by-side, and
magnified modes. It may also show the exact annotation-label raster as a
registration diagnostic. Image contrast, opacity, and stroke controls are
presentation aids and never scientific metrics.

Human review chooses a shortlist. Eligibility still requires deterministic
topology, coverage, label, component/hole, adjacency, source-voxel, IoU,
area-change, and boundary-error evidence. Report raw SVG, gzip-9, optional
Brotli, vertex/path/ring complexity, generation time, and representative
browser parse/render/picking measurements per candidate. A shortlisted
configuration must then pass the complete 3,260-plane corpus and report actual
407-plane sparse-pack sizes and worst slices/regions before a separate
promotion decision may replace the active presentation asset.

## D040 — Stage static delivery on S3/CloudFront and use a manual cross-browser gate

Use IBL-owned S3 as the immutable object store and CloudFront as the preferred
HTTPS/browser delivery boundary for staging and production scientific
releases, projection packs, mesh packs, and catalogs. Keep immutable objects
on content/release-specific keys with long-lived immutable caching; keep
catalogs and mutable aliases separate with appropriate short-lived caching.
Use an S3 REST origin with controlled bucket access rather than relying on an
HTTP-only S3 website endpoint. Configure and verify CORS, MIME types, opaque
gzip serving, byte sizes, SHA-256 values, and cache behavior at the actual
origin before launch. Exact bucket, distribution, domain, and alias names
remain deployment inputs under Q8. Do not access or modify the existing
`iblviz` EC2 host without explicit repository-owner permission.

Treat depth-four orthogonal slice packs as the primary Q5 production candidate,
while retaining both schema-v1 transports until representative `2026_W26`
features pass browser/HTTP measurements at the selected CloudFront origin.
This recommendation does not by itself resolve Q5.

For initial launch downloads, artifact URLs and current-feature/context-rich
exports are sufficient. Polished whole-release packaging and broader local
dataset management may follow without blocking launch. Keep automated
Chromium Playwright as the continuous browser gate and complete a documented
manual Firefox and Safari matrix for release sign-off; automated
Firefox/WebKit CI is not required for launch.

## D041 — Approve the 3-D scientific scope and fail closed on source mismatch

For the optional 3-D context, use deepest-active descendants of the Allen 8
`grey` root. Record Allen 545 (`RSPd4`) as an explicit unavailable-source
exclusion, accept Allen 898 as the one reviewed open-midline source exception,
and preserve nullable Beryl/Cosmos mappings. The repository owner approved
these four choices on 2026-08-22. This resolves those parts of Q12 only; it does
not select final LODs, approve publication, or remove the experimental label.

Derive active inventory from the exact active sparse projection pack and derive
region, whole-brain, and explode centroids from the canonical bilateral 10 um
LUT. Fail candidate generation when canonical centroids lie outside source
surface bounds. The first exact-input audit found four failing signed surfaces
across Allen 927, 526322264, and 599626923, with a maximum axis discrepancy of
109.447 um. Do not clamp, substitute mesh centroids, or mark bounds validation
green. Reconcile or regenerate the affected source geometry before production
promotion.

The repository owner subsequently approved deterministic regeneration from the
same canonical bilateral 10 um annotation for the complete bilateral source
identities of positive Allen 927, 526322264, and 599626923. Regenerate both
hemispheres for each ID so provenance is not mixed within a source identity;
leave every unaffected identity pinned to the GLB. This approval is local-only
and does not authorize smoothing/manual repair, additional IDs, final LOD
selection, publication, a default descriptor, removal of the experimental
label, or donor retirement. The binding handoff is
`docs/rendering/3D_PROMOTION_REVIEW.md`. D042 subsequently supersedes this
regeneration direction.

## D042 — Freeze 3-D anatomy to the complete GLB-derived lab resource

Supersede D041's canonical-annotation regeneration direction. The optional 3-D
view exists only to show the Allen region surfaces supplied by the pinned
public `atlas/meshes.glb`; it is not a geometric representation of an ephys
feature volume and is not required to match the separately generated 2-D
projection inventory region-for-region. Missing or unilateral GLB geometry is
recorded as source provenance and is not synthesized from annotation voxels.

Select the frozen donor lab's `source.eamh.gz` compiled-full resource as the
geometry and LOD evidence baseline: 4,958,039 served bytes, SHA-256
`658d68d81619ef83f7dbd6b032533ecd751fb52d3e7dd734dc90b1086b95baaa`,
989,811 triangles, and 1,130 signed surfaces derived from 566 deepest-active
grey-matter GLB objects. It retains every triangle after the already-reviewed
product scope, exact ML=0 bilateral cut, and planar midline caps. Its 14-bit
position and 8-bit normal quantization plus meshopt/gzip transport remain
accepted; triangle decimation, smoothing, voxel-derived replacement geometry,
and an upgrade LOD are not selected.

The current snake_case schema-v1 runtime may repackage these exact selected
surfaces into its EAM3 transport, but that conversion must preserve the
selected source inventory and triangle topology and must not reopen scientific
geometry review. Publication location and immutable deployment remain
operational follow-up work. Ephys encoding volumes remain a separate product
path rendered only as linked coronal, sagittal, and horizontal 2-D slices.

## D043 — Select the W26 all-forward voxel-center geometry

For the checksummed `ea_active/2026_W26` 50 um encoding volume, select stored
axes `(x, y, z)` as `(ML, AP, DV)` with all-forward array directions and integer
indices at voxel centers. Use `reference_space_id=allen-ccf-2017`,
`grid_id=allen-ccf-2017-50um`, shape `(228, 264, 160)`, and this row-major
`index_to_world_um` affine:

```text
[ 50,   0,   0, -5739 ]
[  0, -50,   0,  5400 ]
[  0,   0, -50,   332 ]
[  0,   0,   0,     1 ]
```

The repository owner, acting as scientific owner, inspected the linked
coronal, sagittal, and horizontal candidate review and authoritatively
confirmed `ml-forward_ap-forward_dv-forward` with the voxel-center convention
on 2026-08-24. The selected candidate has whole-mask Dice `0.9940758117`, IoU
`0.9882214021`, and W26 precision `1.0` against the hash-pinned Allen 50 um
annotation. Those measurements support the review but are not substituted for
the owner's authority. The complete confirmation and source hashes are
preserved in `docs/data/VOLUME_2026_W26_GEOMETRY_SELECTION.json`.

Retain the officially documented outside-brain sentinel `0.0`. A full streaming
audit of all 394,859,520 values in the pinned W26 object found zero NaNs and
zero infinities, so the schema-v1 `nonfinite` missing policy is explicit but
classifies no W26 source values. This resolves Q4 for this exact source object
only. It does not select the Q5 transport, authorize publication, or generalize
the affine to another volume vintage, resolution, or source hash.

## D044 — Publish the complete original cluster catalog

Publish all 14 scalar cluster features declared by the original
`int-brain-lab/ephys-atlas-web` repository at
`1d908bea095be2616a750d939d143f3b4db2a641`. Use the exact unit mapping in
`int-brain-lab/ephys-atlas-web/tools/ephys_units.py`: amplitudes in V, amplitude variability in
dB, drift in um/h, firing rate in Hz, spike/presence variability in counts,
noise cutoff in arbitrary units, and the remaining QC quantities as fractions.
This is the repository owner's authoritative scientific approval of the D038
catalog, including the audited negative, capped, binary, and heavy-tailed source
values.

Do not clip, winsorize, replace, filter, or reinterpret source observations.
Descriptions may explain the pinned upstream implementation, including that
`presence_ratio_std` is the standard deviation of raw binned spike counts,
`missed_spikes_est` is capped at 0.5, `noise_cutoff` is signed, drift is an
accumulated depth-change rate, and `slidingRP_viol=1` is the legacy pass value.
These explanations do not change the stored quantity.

Retire the legacy website's fixed `XLIMS` in favor of automatic robust v2
bounds. Use a presentation-only log default only for audited strictly-positive
heavy-tailed quantities; keep zero-bearing, signed, bounded, and capped metrics
linear so valid zeros are never hidden. The machine authority is
`docs/data/CLUSTERS_CATALOG_SELECTION.json`, and production builds must match
its source snapshot/table hash, pinned legacy source files, complete feature
catalog, units, descriptions, and display policy exactly. This resolves Q6.

## D045 — Retain exact 2-D anatomy geometry after human smoothing review

Close the anatomy smoothing investigation without a shortlist. On 2026-08-26,
the repository owner compared the exact option A against the visibly
consequential 7.5 um GEOS whole-coverage option B with the outer boundary fixed.
They selected `A clearly better` for the representative coronal, sagittal, and
horizontal views. The predeclared guided rule therefore stopped before the
stress round. Independently, B was already quantitatively rejected by the
provisional IoU/error gates, while the eligible 2.5 and 5 um configurations did
not move sampled geometry.

Retain `allen-ccfv3-10um-bilateral-exact-599b5e0bbab1` as the presentation,
scientific geometry, and affine authority. Do not run shortlist full-corpus
validation, implement a shared-chain smoother, create a smoothing derivative,
or migrate the active projection pack. Future smoothing work requires new
evidence and an explicit reopened decision. The machine-readable answers and
concise evidence are recorded in
`docs/rendering/ANATOMY_SMOOTHING_SELECTION.json` and
`docs/rendering/ANATOMY_SMOOTHING_REVIEW.md`.

## D046 — Offer exact linear/logarithmic histogram switching

For regional observation distributions, retain the complete linear histogram
and permit an additional complete logarithmic variant with its own edges,
global counts, and regional typed-binary count arrays. Never implement the
toggle by stretching counts already accumulated into another binning. A log
variant is valid only when all finite source observations are strictly
positive; otherwise the browser disables Log with an explanation.

The viewer defaults to the release-declared preferred axis, exposes Linear and
Log as immediate presentation choices, persists an explicit choice separately
from color scaling in URL v4, and records the selected axis in comparison CSVs.
This is presentation and descriptive binning only: source values, regional
summaries, statistics, coloring, and underlying-value downloads do not change.

For the D044 cluster catalog, generate both variants for the audited positive
heavy-tailed features and prefer Log. Other cluster features remain linear-only.
Regenerate under a new immutable output release ID while retaining the exact
content-addressed source snapshot identity; never mutate the validated earlier
candidate.

The independent color/histogram controls and D044's Firing-rate Log preference
are superseded by D047. The exact dual-histogram contract and immutable-release
requirements remain in force.

## D047 — Use one value scale and prefer Linear for firing rate

Use one user-facing value-scale selection for color normalization, the global
distribution x-axis, the compact range distribution, range handles, markers,
pointer inversion, keyboard adjustment, and whole-window translation. Both the
settings selector and distribution buttons edit the same URL-v4 `scale` state;
retire the independent `histScale` field without a migration because the viewer
is pre-alpha and unpublished. Exact linear and logarithmic histogram variants
remain separate release artifacts and underlying observations do not change.

Log is available only when the active presentation range is strictly positive
and, for regional data, the release contains an exact Log histogram. An invalid
explicit Log request reconciles canonically to Linear while preserving the
feature and manual range; it must never blank regional coloring. Logarithmic
range-window movement preserves width in transformed space, hence a
multiplicative ratio rather than an additive difference.

On 2026-08-26 the repository owner visually compared the exact Linear and Log
Firing-rate distributions and judged Linear better. Therefore Firing rate now
prefers Linear while retaining its exact Log alternative. The other five
audited positive heavy-tailed cluster features retain their existing Log
preference. Record availability separately from preference in the versioned
catalog selection and rebuild a new immutable candidate; preserve both earlier
candidates unchanged.

The one-scale architecture remains active, but the Firing-rate preference is
superseded by D048 after continued visual review.

## D048 — Default firing rate to the reviewed Log range

On 2026-08-26, after reviewing the synchronized implementation in the complete
atlas workspace, the repository owner superseded D047's Firing-rate Linear
preference. Default Firing rate to Log with the visually selected 3.73–17.8 Hz
display interval, retaining Viridis and regional Mean. Treat that interval as
the release-declared automatic default so Reset returns to it without writing a
manual URL range; explicit user overrides remain shareable.

This changes presentation metadata only. Retain the exact Linear and Log
histogram variants and all 925,251 source observations unchanged. Record the
new preference in another versioned catalog selection and build a fourth
immutable candidate without changing or deleting the earlier three.

## D049 — Retain legacy Top and authorize exact Top/Swanson assets under MIT

On 2026-08-27, after three guided reconstruction rounds, the repository owner
chose to retain the exact deployed legacy Top geometry. The 25 µm, canonical
10 µm, and shared-boundary smoothing experiments consistently improved
boundary continuity but were consistently worse than legacy for smoothing and
anatomical shape. Every shared-boundary candidate also failed the provisional
per-region IoU gate. Close P2T without a reconstructed shortlist; do not pursue
another Top reconstruction unless a future decision explicitly reopens it.

The repository owner also explicitly authorized the following exact official
IBL deployment artifacts under the MIT License of
`int-brain-lab/ephys-atlas-web`:

- `slices_top.json`, SHA-256
  `4dc788df3da667c8dde5a9f1b0abc258715a916cb8609542bdd849f793815c30`;
- `slices_swanson.json`, SHA-256
  `347ad18c2eb0fad1012d30432ff4abf8a09dc0acc0f33b57efbdd2790826acba`.

The complete authorization and MIT notice are committed at
`LICENSES/IBL-EPHYS-ATLAS-V1-STATIC-ASSETS-MIT.txt`, itself pinned by SHA-256
`f31adf14af0265cae0f866a515bda9b0750f7473d40cef5598c7f4305037ce37`.
This resolves Q13 only for those exact byte sequences. A production projection
pack must verify their pinned sizes, hashes, and path inventories; embed the
exact committed notice as a verified plain-text resource in its immutable file
graph; and record the evidence identity on both static sources. Missing,
modified, differently hashed, or free-form substitute evidence fails closed.

## D050 — Separate value scale from distribution domain

Use two independent presentation controls for scalar feature distributions:

- value scale: `linear`, `log`, or `symlog`, labelled Linear, Log, and Signed
  log in the viewer;
- distribution domain: `full` or `focused`, labelled Full and Focused.

One resolved value scale continues to govern color normalization, the global
distribution x-axis, the compact range distribution, range handles, markers,
pointer inversion, keyboard adjustment, and whole-window translation. This
preserves D047's synchronization invariant. Changing Full versus Focused
changes only the global distribution and selected-region comparison domain;
the compact color-range distribution remains Full under the resolved scale, so
changing the analytical view does not silently change coloring or a manual
color interval. D053 supersedes this compact-Full viewport rule while retaining
the invariant that a domain change never mutates the color interval or coloring.

Signed log uses the exact natural-log transform
`T_c(x) = sign(x) * ln(1 + abs(x) / c)` and inverse
`T_c^-1(y) = sign(y) * c * (exp(abs(y)) - 1)`, where `c` is finite, strictly
positive, expressed in the feature's raw units, and owned by the immutable
release. The browser and URL must never estimate or override `c`. Signed log
does not imply a diverging colormap or a scientifically meaningful zero
center. Log is available only when every finite observation in the complete
representation population is strictly positive; focused bounds cannot make an
otherwise ineligible feature eligible for Log.

Every declared scale/domain combination is an exact binning computed from the
raw finite observations, or from valid voxels for a volume. Counts must never
be transformed or rebinned from another histogram. Focused binnings retain
exact underflow and overflow counts and percentages against the complete
population denominator; visible bins are not renormalized and may sum to less
than one. Stored edges are strictly increasing raw-unit values. Underflow is
`x < edges[0]`, overflow is `x > edges[-1]`, interior bins are left-closed and
right-open, and the final bin includes `edges[-1]`; a value exactly on either
domain endpoint is therefore visible. A reported tail percentage is exactly
its tail count divided by the applicable complete finite-population count. For
a regional feature, each selected region has exact counts over
the same edges and tails, and
`underflow + sum(bin_counts) + overflow` equals that region's finite
observation count. The corresponding global equality uses the global finite
count. A volume always retains a valid-voxel global distribution, with the
analogous equality against `valid_voxel_count`. D078 permits exact regional
companion curves over subsets of those valid voxels without changing the
global population or histogram edges.
Full binnings cover the complete finite domain and therefore have zero tails.
Linear/Full remains mandatory for every nonempty scalar population.

Available scale/domain combinations form a rectangular cross-product so the
two controls remain independent. A representation has one release-owned
Signed-log threshold and, when Focused is offered, one release-owned raw-value
focus interval shared by its scale variants. Raw domain endpoints must agree
across all scale variants for a given domain. Scale availability, Signed-log
threshold, Focused availability/bounds, and preferred scale/domain are
feature-and-representation-specific release metadata. Regional and volume
preferences must not overwrite one another when a feature exposes both.

URL v4 persists only explicit user choices as `scale=linear|log|symlog` and
`dist=full|focused`; omitted values resolve through release defaults. Thresholds
and focus bounds are immutable release data and are not URL parameters. When a
feature or representation does not support an explicit choice, canonicalize
to Linear/Full while retaining the feature and any still-valid manual color
range. Distribution exports record the resolved scale and domain, exact raw
edges/counts/tails, complete-population denominator, Signed-log threshold when
applicable, and focus bounds when applicable. Underlying-value exports remain
unchanged.

Implement this as one coherent in-place schema-v1 cutover across regional
statistics, volume summaries, feature display metadata, Python and TypeScript
validators, builders, the golden fixture, published and local readers, viewer
state, and exports. Do not add compatibility adapters or a shadow distribution
schema. Rebuild affected scientific products under new immutable release IDs;
never mutate existing releases. D050 supersedes D046/D047 where they limit the
contract to Linear/Log or one full-domain histogram, while retaining D047's
single-scale synchronization and exact-binning requirements. D048's reviewed
cluster firing-rate Log preference and 3.73–17.8 Hz automatic color interval
remain the current release choice until an audited owner selection explicitly
supersedes them.

No per-feature Signed-log threshold, focus interval, availability set, or new
preferred scale/domain is selected by this decision. Read-only audits must
cover channel, cluster, `brainwide_map`, and volume source populations, with
owner-reviewed representation-specific selection artifacts resolving Q14
before scientific release rebuilds.

## D051 — Author custom data with `ibl-ephys-atlas` and import ZIP only

Retain the historical IBL Ephys Atlas product name for a public authoring
distribution even though its supported scalar inputs are modality-neutral.
Use PyPI distribution `ibl-ephys-atlas`, Python namespace
`ibl_ephys_atlas`, CLI prefix `ibl-ephys-atlas`, and local interchange suffix
`.ibl-ephys-atlas.zip`. Retain the existing historical `ephys-atlas-*` schema
format identifiers rather than performing a product-wide terminology reset.

Implement the public authoring API in this repository beside the canonical
schema-v1 serializers, validators, browser consumer, and publishing validation;
do not add v2 authoring to the legacy `iblbrainviewer` package. Keep public
generic mechanics distinct from official dataset-specific recipes, but make
both consume the same release contract rather than maintaining two serializers.

Use `iblatlas` as the anatomical authority. Regional identity validation,
acronyms, metadata, and Allen/Beryl/Cosmos mappings come from `BrainRegions`;
supported Allen volume grids and coordinate conversions come from explicit
`AllenAtlas`/`BrainCoordinates` adapters. Do not copy those authorities or infer
an affine from a volume's shape/resolution. Record the installed atlas/tool and
relevant source identities in provenance.

The browser local-import product accepts one ZIP, not a directory tree. The ZIP
contains the existing schema-v1 release graph directly at its root and is only
an ingestion container. Validate its bounded safe inventory, complete
transitive graph, served-byte sizes, and SHA-256 values before one atomic
IndexedDB admission; store individual resources and discard the outer archive
so runtime access stays transport-neutral and efficient.

Make local identity persistent and explicit. Local data is never uploaded
implicitly, local URLs do not transfer the release, duplicate immutable
releases require explicit deletion, and local deletion remains separate from
published-resource cache clearing. The current folded regional presentation
cannot represent independent left/right feature values, so the first API is
non-lateralized by default and requires explicit hemisphere folding. Volumes
retain spatial laterality through an exact supported reference-space identity,
grid, affine, and validity policy.

The first vertical slice is regional scalar authoring plus ZIP import; explicit
`iblatlas`-backed volume authoring follows. Remote publishing remains a
separately authorized operation over already-built releases and never becomes
part of scientific transformation. The binding detailed plan is
`docs/data/CUSTOM_DATA_AUTHORING.md`.

## D052 — Default regional channel `peak_val.raw` to Linear/Focused

For the pinned `2026_W32` regional channel population, expose `peak_val.raw`
with Linear and Signed-log value scales, using the exact raw-unit Signed-log
linear threshold `1.23`. Expose Full and Focused analytical domains, using the
exact Focused raw-value bounds
`[-9.467077467918395, 2.5583932574651715]`. Prefer Linear and Focused when the
URL contains no explicit scale or distribution-domain override.

This owner-reviewed choice follows a complete finite-population audit: 380,884
finite values span `-4221.428899850252` to `1341.0694115214876`; the approved
Focused interval is the exact 1st-to-99th percentile interval and has 3,809
observations in each tail. Under Full Linear, the largest bin contains
99.8534987030172% of observations, which obscures the central distribution.
Ordinary Log is unavailable because the population contains both negative and
positive values.

Apply this choice only to `peak_val.raw` in the regional channel
representation. Retain the D050 Linear/Full baseline for every other channel
feature, keep representation-specific selections independent, and build a new
immutable local release rather than changing an existing release. This is a
partial Q14 resolution and does not authorize remote publication.

## D053 — Apply Full/Focused to the compact range viewport

Use the resolved Full/Focused distribution binning for the compact color-range
histogram as well as the global and selected-region distributions. This makes a
Focused viewport useful for highly skewed populations instead of compressing a
robust color interval into an effectively immovable Full-domain slider. Show
the exact focused underflow and overflow counts beside the compact histogram.

Changing the distribution domain changes only histogram content and interaction
coordinates. It must not change automatic or manual color bounds, colormap
normalization, source values, or brain coloring. When an existing bound lies
outside the current viewport, preserve and label its exact value, show an
off-scale edge marker, and disable track dragging to prevent an accidental
clamp. Exact numeric entry remains available, and selecting Full restores drag
editing over the complete release-declared domain.

This is a viewer interaction decision and requires no schema or release rebuild.
It supersedes only D050's requirement that the compact histogram remain Full;
D047/D050 scale synchronization, exact release-owned binnings, whole-population
Focused normalization, URL state, and scientific selections remain unchanged.

## D054 — Approve the complete audited Q14 distribution selections

On 2026-08-29, the repository and scientific owner approved the exact
hash-bound 155-feature Q14 human-review record: all 34
`q14-agent-candidate-policy-v1` proposals were accepted and the other 121
feature/representation choices were explicitly retained unchanged. No proposal
was edited and no feature remained unreviewed. The normalized review record has
SHA-256
`6224edf1c495e573dc83045e2a85ec3a234e3d98f3d8a35637dc13a0150295de`.

The authoritative choices are enumerated completely in
[`data/CHANNELS_DISTRIBUTION_SELECTION.json`](data/CHANNELS_DISTRIBUTION_SELECTION.json),
[`data/CLUSTERS_DISTRIBUTION_SELECTION.json`](data/CLUSTERS_DISTRIBUTION_SELECTION.json),
[`data/BRAINWIDE_MAP_DISTRIBUTION_SELECTION.json`](data/BRAINWIDE_MAP_DISTRIBUTION_SELECTION.json),
and
[`data/VOLUME_2026_W26_DISTRIBUTION_SELECTION.json`](data/VOLUME_2026_W26_DISTRIBUTION_SELECTION.json).
The channel inventory has 25 Focused domains (18 preferred), 7 Log scales,
and 17 Signed-log scales, with Linear preferred throughout. The cluster
inventory has 10 Focused domains (8 preferred), retains the six reviewed D048
Log scales, and adds preferred Signed-log for `noise_cutoff` using the lowest
audited positive threshold candidate. D052 `peak_val.raw` is retained exactly.
All 30 Brain-Wide Map and 41 volume features remain Linear/Full.

These are representation-specific presentation choices. They do not change
source observations, geometry, validity, palettes, or color ranges. Rebuild
the exact source binnings into new immutable local releases and retain every
prior release. This decision resolves Q14 and authorizes the necessary local
selection, build, validation, and development-default work only. It does not
authorize remote publication, remote aliases/origins, a paper vintage, or the
production volume transport.

## D055 — Share local datasets as unlisted expiring CloudFront/S3 objects

Add an optional browser-only sharing path for already-imported, fully validated
schema-v1 releases. A share is an informal, unlisted copy for collaboration; it
is not an official publication, does not enter `catalog.json`, does not acquire
an alias, and must be labelled **Shared** rather than **Published**. Anyone with
the link may read or forward it. This is not a confidentiality mechanism.

Use a separate private IBL-owned S3 bucket or rigorously isolated prefix as the
durable share store and a separate CloudFront data origin as the only browser
read/write boundary. Configure CloudFront Origin Access Control to sign S3
origin requests. Do not expose anonymous S3 access, permanent AWS credentials,
Cognito identities, Lambda, EC2, user accounts, or the capability-based
publishing API in the first sharing version. Official publishing retains D009,
D040, schema validation before exposure, immutable release/catalog semantics,
and its separately authorized lifecycle.

The sender generates at least 256 random bits with the Web Crypto API and
uploads the already-validated individual IndexedDB resources beneath an opaque
`shares/<share-id>/` prefix. Each object upload supplies the declared checksum
and `If-None-Match: *`; S3 policy must enforce create-only conditional writes so
an existing share cannot be overwritten. Upload the root manifest and a small
completion marker last. A recipient must require the marker and then replay the
ordinary complete schema-v1 graph, served-byte, SHA-256, path, and semantic
validation before rendering. The marker is only a completion convention: with
no trusted control plane, it is not proof that the uploader supplied a valid
release.

Anonymous upload capability must be isolated and bounded operationally. The
CloudFront behavior and S3 policy grant only the minimum object creation and
read actions under the share namespace, deny deletion/listing/ACL/bucket
administration and all unwanted HTTP methods, and retain S3 Block Public Access.
Use AWS WAF method filtering and rate-based rules, fixed S3 Lifecycle expiry,
client-side release/resource ceilings for honest users, a non-executable data
origin with restrictive response headers and viewer-origin CORS, storage/request
monitoring, budget alarms, and a documented emergency switch that disables
uploads. Initial shares have no user-managed deletion, ownership recovery,
catalog discovery, or indefinite-retention promise.

This design deliberately accepts a residual abuse risk: without a trusted
component, aggregate bytes, per-person quotas, ownership, validity before
storage, and an absolute spending cap cannot be enforced reliably. Q15 retains
the exact deployment names, expiry, limits, WAF thresholds, alarms, and kill
switch as choices that an implementation agent must not invent. Evidence of
abuse or requirements for durable shares, revocation, ownership, quotas, or
private access triggers a fresh decision on a trusted control plane; it does
not silently expand this MVP into publishing.

## D056 — Organize datasets by project, release, feature, and view

Organize public scientific navigation as **Project -> Dataset -> Release ->
Feature -> Representation**. Use Project as the durable user-facing grouping,
not Paper: Ephys Atlas contains channel features, cluster features, and
encoding volumes, while Brain-Wide Map is a clearly separate project. Present
browser-local imports under **My data**, which is a UI section rather than an
official public project or publication claim.

Add a project edition concept for a named coordinated mapping from the datasets
in one project to exact immutable release IDs. A paper-facing edition is frozen
and reproducible. Switching datasets inside an edition selects the mapped
release; explicitly selecting a different dataset release leaves that edition
and must be disclosed as a custom version or outside the named edition. Mutable
aliases and defaults resolve before loading and URL commitment; share URLs,
exports, and downloads retain exact immutable dataset/release identity.

Use the desktop top-bar order **Project, Dataset, Feature, View**. Keep release
selection attached to Dataset, display a concise friendly release label plus
status, and expose the exact release ID as secondary technical information.
Rename the user-facing Representation control to **View**, combining the
release-declared representation and applicable parcellation, while retaining
`representation` as the schema/domain term.

Implement project membership, friendly release presentation, and edition
mappings through the public catalog contract rather than frontend hardcoding.
Preserve project/edition or disclosed custom-version context in URL history
when it affects dataset switching, alongside the exact active dataset and
release. The complete accepted interaction and catalog requirements are in
[`frontend/DATASET_NAVIGATION.md`](frontend/DATASET_NAVIGATION.md). Q9 retains
the exact paper-facing edition/alias names, release IDs, default, and freeze
process; this decision does not invent them.

## D057 — Use release-preferred palettes with explicit diverging centers

Treat the existing representation-level scalar-display `colormap` as a
release-owned preferred palette. The viewer's default selection is Auto: it
resolves the active feature representation's preference and otherwise falls
back to Viridis. An explicit user palette overrides Auto across feature
changes and is persisted in URL v4; omitted `cmap` means Auto, and Reset returns
to Auto. Regional and volume representations may prefer different palettes.

Use one classified registry for SVG, Canvas, gradients, legends, and controls:
the sequential Viridis, Cividis, Magma, Plasma, Inferno, Blues, and YlOrRd
palettes plus the diverging Coolwarm palette. A diverging palette is available
only when the representation declares an explicit finite release-owned
`diverging_center`; never infer that center from the arithmetic midpoint, a
Signed-log threshold, or zero. A preferred diverging palette requires such a
center, while a representation with a sequential preference may still declare
one to permit an explicit diverging user choice.

When the active range straddles the center, normalize the lower and upper sides
independently onto the lower and upper halves of the palette. When a manual
range lies wholly on one side, use only that side's half-palette; a range bound
equal to the center maps to the neutral midpoint. Apply this identically across
all scalar presentation surfaces.

This decision approves the viewer and schema machinery only. Q16 retains every
real channel, cluster, Brain-Wide Map, and volume feature/representation
preferred-palette and diverging-center choice. Implement and test the machinery
with synthetic fixtures without editing D054 selections or rebuilding real
releases. The bounded implementation tasks and UI follow-ups are recorded in
[`tasks/2026-09-02-scalar-presentation-followups/`](tasks/2026-09-02-scalar-presentation-followups/README.md).

## D058 — Build flexible multi-feature comparison around release-owned z-scores

Add a multi-feature comparison workspace as the fourth immediate product
priority recorded in `IMPLEMENTATION_PLAN.md`. Model comparison as an arbitrary
ordered feature scope rather than a fixed number of slots. Provide
three coordinated ways to inspect that scope: Focus for a few large spatial
maps, a virtualized Gallery for tens or hundreds of spatial maps, and Profile
for all compatible features at one or more selected locations. These are
replaceable UX compositions over one domain, application-session, data-port,
and retained-rendering foundation; scientist review may change their layouts
without changing the scientific or transport contracts.

Comparison visual encoding uses z-scores with one shared, symmetric scale.
Native values and units remain available in tooltips, details, and the ordinary
single-feature workspace, but are not presented as directly comparable colors.
The immutable release owns the canonical feature order and the exact
normalization definition and parameters. Filtering preserves relative
canonical order; any discovery-oriented reordering must be explicit and URL-
persisted. Q17 retains the real per-dataset normalization populations and
transform order, so infrastructure work uses synthetic reviewed parameters and
must not infer them from feature names or runtime values.

Compatibility means that every feature in one spatial comparison answers the
same kind of anatomical query. Initially, regional comparisons require a
shared parcellation and volume comparisons require an exact shared
`reference_space_id`; compatible volumes may retain different grids and map
the shared ML/AP/DV cursor through their own affines. Do not mix regional and
voxel samples in one spatial view merely because both can be standardized.
Mixed-representation profiles require an explicit future sampling rule.

Keep comparison intent independent from visible work. Application state may
name `all`, a release-owned group, or an explicit ordered selection, while the
Gallery loads and renders only visible tiles under bounded request, decoded-
memory, and viewport budgets. Preserve `ProjectionViewportFactory` as the
renderer boundary, keep the ordinary single-feature session intact, and hide
physical storage behind comparison data ports. Measure existing per-feature
resources before adding location-oriented matrices or chunks; if added, update
schema v1, producers, validators, HTTP/local readers, fixtures, and consumers
as one contract change. Coordinate durable comparison URL state with D056/D061.

The phased implementation and scientist-review gates are recorded in
[`tasks/2026-09-02-multi-feature-comparison/`](tasks/2026-09-02-multi-feature-comparison/README.md).

## D059 — Use isolated staging and production roots in the private Atlas bucket

Use the IBL-owned private `us-east-1` bucket
`ibl-brain-wide-map-private` for both staging and production browser artifacts.
Keep the environments isolated under these exact roots:

```text
aggregates/atlas/ephys-atlas-web-v2/staging/
aggregates/atlas/ephys-atlas-web-v2/production/
```

These child namespaces must not collide with the canonical/source aggregate
objects already stored below `aggregates/atlas/`. Within each root, immutable
release and pack keys are create-once and must be protected against overwrite;
catalogs and aliases remain explicitly separate mutable objects. Production
promotion copies already-validated bytes without changing their scientific
content or immutable identity.

Use `ephys-atlas.iblcore.org` as the planned initial public viewer domain. This
selection does not claim that DNS, TLS, hosting, or public data delivery is
already provisioned, and it does not require scientific data to share the
viewer's hostname. Q8 retains the exact HTTPS data origin/routing, direct-S3
versus publishing-service workflow, cache/CORS/MIME/Range rules, and deployment
verification. Q2, Q5, and Q9 continue to govern production scientific content,
volume transport, and paper-facing defaults.

## D060 — Use one AWS static-delivery boundary and a local publisher

For the initial deployment, host both the compiled Vite viewer and public data
through CloudFront backed by the D059-selected private S3 namespace. Do not add
Cloudflare Pages or an always-running EC2, container, Lambda, or other HTTP
publishing service. CloudFront is the only public runtime delivery boundary;
the browser continues to require no mutation API.

Use `ephys-atlas.iblcore.org` for the production viewer and serve its static
application and data from the same CloudFront distribution. Keep the
application below a distinct `site/` child of the production root, with a
short-lived or revalidated entry document and content-addressed immutable
assets. Keep schema-v1 catalogs, datasets, releases, and validated packs in
their existing distinct paths. Configure the distribution's origin path or
behaviors so that only the selected deployment namespace is reachable; its S3
Origin Access Control and bucket policy must not expose sibling canonical
source objects. Retain explicit public CORS where external scientific clients
need it even though first-party viewer reads are same-origin.

Publication is an operator-invoked repository command running locally with
temporary, least-privilege AWS credentials. It reuses the implemented
publishing validation and immutable-release rules without calling the HTTP
publishing API: validate the complete already-built graph, upload privately
and resumably, create immutable production keys without overwrite, verify
remote metadata/integrity, and update mutable catalogs and aliases last as the
logical publication commit. Ad hoc `aws s3 sync` is not the publication
contract. The implemented capability-token WSGI service remains usable for a
future multi-publisher requirement but is not deployed or launch-critical.

Use a separate staging distribution or otherwise isolated non-production
delivery boundary before production; do not make the D059 staging prefix
public through the production distribution. Exact staging hostname, DNS
provider/configuration, ACM certificate, cache/CORS/MIME/Range settings, and
the first authorized staging artifacts remain deployment inputs under Q8.
CloudFront plan selection is operational rather than architectural: begin with
the smallest suitable plan, measure real transfer and request counts, and
upgrade when its allowance or observability is insufficient.

## D061 — Curate immutable project editions and resolve navigation before loading

Refine D056 without changing its Project, Dataset, Release, Feature, and View
hierarchy. Govern project membership, edition mappings, release presentation,
and catalog defaults through a repository-versioned curator configuration and
an explicit catalog compile/promote operation. Ordinary dataset publishers may
make validated immutable releases available, but cannot publish or mutate a
cross-dataset edition. Validate the complete prospective catalog graph before
an atomic catalog-last promotion, retaining the last-known-good public catalog
on any failure.

Treat each `(project_id, edition_id)` mapping as an immutable identity. Once an
edition ID has been exposed, a later catalog may retain or omit it but must not
map it to different dataset releases. An edition records an explicit frozen
scope: every dataset in that scope appears exactly once with one exact
immutable release, but the scope need not equal the project's future dataset
membership. Adding a dataset to a project therefore does not invalidate an old
edition. Q9 separately retains the approved scope and exact mappings for the
real paper edition.

Use explicit browser navigation context rather than inferring scientific
claims from matching IDs:

- coordinated context records exact project and edition IDs;
- custom context records the project and may retain the edition it was based
  on;
- local context identifies browser-local data and is not a public project.

An individual release override enters custom context and may disclose
`Individual releases · based on <edition>`. Dataset switches in that context use
the retained edition as a baseline where it has a mapped dataset; they do not
silently re-enter the edition. Only an explicit edition selection restores the
coordinated claim. Public catalog data and local inventory remain distinct
types and are composed into a browser-only navigation model with an explicit
source discriminant; reserve the public `local` identity against publication.

Separate unresolved navigation intent from resolved application state. Load
and validate the catalog before resolving blank defaults, aliases, URL input,
or `popstate`; then commit exact project/context/dataset/release identity and
only then load the release. A published dataset session never receives a null
release. Blank-page defaults are catalog-owned through an exact default
project, per-project default dataset, and optional default edition. Existing
exact URL-v4 dataset/release links remain custom context. Invalid explicit
identities fail with recovery choices rather than silently adopting a default.
Aliases are entry affordances only and canonicalize immediately to exact IDs.

Keep the wide context bar as **Project, Dataset, Feature, View**. Project owns
edition selection, presented as coordinated releases rather than a version set,
plus a **Choose releases individually** choice and discloses the
active edition or custom baseline on its secondary line. Dataset owns release
selection and displays a friendly label while exposing the immutable ID.
Release status is the optional structured catalog enum `legacy | development`;
absence means no durable status. Recommended is derived from active catalog
context and Local from source. On narrow screens, replace cramped Project and Dataset
fields with one staged Data chooser that preserves project, edition/custom,
dataset, and release disclosure. Menus use labelled accessible groups,
predictable keyboard traversal, Escape/focus restoration, and live loading or
error announcements.

Implement the contract through one schema-v1 producer/consumer cutover using
synthetic project and edition values. The binding details and green delivery
sequence are in [`frontend/DATASET_NAVIGATION.md`](frontend/DATASET_NAVIGATION.md).
Dataset aliases remain administrative inputs, and curator-owned edition aliases
resolve to exact IDs before catalog emission; browsers and share URLs never
retain either symbolic form. Q9 still owns all real public IDs, labels,
mappings, default values, alias names, and the paper freeze procedure.

## D062 — Use Linux as the canonical release environment

Build, preflight, and publish production scientific releases on Linux from a
clean `main` checkout. Record the builder commit and the operating system,
machine, Python, and NumPy versions in release provenance. The production
preflight must validate the complete schema-v1 graph, require immutable source
and release identities, reject local/candidate naming, and prove that the
recorded builder commit equals the checked-out commit.

Use macOS for fast development, source refresh, validation, browser testing,
and local scientific preview. Small platform-dependent numeric or raster
differences are acceptable in that lane because macOS-built releases cannot be
promoted. Canonical screenshot pixels are likewise generated and compared on
Linux; macOS retains semantic browser coverage without asserting host-specific
font rasterization pixels. This decision does not select Q2 scientific data,
Q5 volume transport, Q8 infrastructure details, or Q9 public defaults.

## D063 — Group data selection and prioritize feature exploration

Owner direction recorded 2026-09-05. Refine only the presentation rules in
D056/D061: one **Data** chooser replaces separate Project and Dataset fields
at every width. Catalog-ordered project names label groups; datasets are direct
choices. The closed trigger preserves the project/dataset breadcrumb. **My data**
remains a distinct browser-local section. Dataset selection uses existing
navigation transitions, preserving an active edition/custom baseline within a
project and resolving the target project's catalog-owned context across projects.

A compact **Release** control near Data groups coordinated editions, **Choose
releases individually**, and the active dataset's exact immutable releases.
Its secondary line visibly discloses the edition or individual-release baseline.
An explicit exact-release choice enters custom context even when its ID matches
an edition; only explicit edition selection restores coordination. Release IDs,
status and descriptions are readable in the menu; Info retains full provenance.

**Feature** is the most prominent header control, with dynamic search, shortcuts,
and release-declared metadata/units. **Display & parcellation** sits above the
visualization, including during maximization. It groups regional/volume
representation and applicable parcellation choices; it does not imply slice
orientation or layout. The internal representation contract is unchanged.

Use the same accessible menu implementation at every width, opaque popovers,
one selected indicator per choice, and two header rows on narrow screens before
truncating critical names. Preserve local/development/legacy disclosure from
existing source and catalog metadata. Shorten only exact reviewed title/project
combinations; arbitrary publisher titles pass through unchanged.

This decision does not change scientific choices, catalog/edition mappings,
defaults, URL v4, immutable identity, rendering contracts, or Q2/Q5/Q8/Q9.


## D064 — Put rare version changes in Data details

Owner direction recorded 2026-09-05. Remove Release from the header and rename
Info to **Data details**. Data and Feature remain the primary exploration
controls. Keep development, legacy, and browser-local status visible beside Data,
using catalog/source metadata rather than inferring status from custom context.

Data details exposes the current version, exact release ID, creation date, and
existing scientific metadata/provenance. Show **Only available version** when
there is one version; otherwise offer **Change version…**, opening one list for
the current dataset. Selecting a different version acts directly. Selecting the
already active version is a no-op. There is no coordinated/custom mode chooser.

Preserve immutable edition mappings, custom baselines, exact URLs, dataset
switching, and recovery internally. Disclose a deviation from a retained named
snapshot in Data details in plain language. Offer an explicitly named return to
that snapshot when applicable, explaining that it also governs subsequent dataset
switches. Without a retained snapshot, offer the catalog default for the current
dataset; restoring a project snapshot must name that broader scope. Never infer
coordination merely because exact release IDs happen to match.

This supersedes the presentation/disclosure requirements of D061/D063 only.
Scientific choices, schema, publication, immutable identities, and Q9 remain
unchanged. Named snapshot selection need not occupy an everyday control.


## D065 — Keep display and parcellation in the header

Owner direction recorded 2026-09-05. Put **Display & parcellation** alongside
Data and Feature in one desktop header row. Remove its separate workspace row
and the corresponding reserved space in maximized views. On narrow screens,
Data and Display & parcellation share the first row, with Feature below.

This supersedes only D063's placement of the display control above the views.
Representation/parcellation behavior, URL state, and scientific choices remain
unchanged.


## D066 — Develop a native 3-D component candidate

Owner direction recorded 2026-09-06 confirms the
[native-component handoff](tasks/2026-09-02-native-3d-mesh-components/README.md)
as permitted independent, non-launch candidate work. Preserve the pinned GLB
scope and source-to-world transform while evaluating connected components
without clipping triangles or generating caps. Separate component identity,
regional presentation, lateralization, and explode displacement; medial
components may have zero displacement. Do not smooth, decimate, weld, or
replace surfaces with annotation-derived geometry.

D042 remains the selected default and immutable rollback evidence. This permits
candidate machinery, additive local builds, and comparison; it does not select
a new default, settle unresolved neutral-presentation or classification choices,
or authorize remote upload/publication. Record those choices and obtain owner
visual review before selecting a replacement.

Use one coherent schema-v1 producer/consumer contract and one retained renderer.
Preserve the original D042 graph and produce a separately identified lossless
contract repack for runtime comparison if the contract changes. Validate a
durable archive before deleting or replacing local D042 evidence; missing
archive authorization does not block additive synthetic work.

## D067 — Full AGEA catalog with one metadata bundle

Owner direction recorded 2026-09-06 activates AGEA as independent non-launch
work. Browse the full source experiment catalog while displaying one selected
expression volume at a time. Keep anatomical region navigation in the left
panel and select gene/experiment through a searchable feature control. Preserve
experiment IDs where gene symbols repeat; do not aggregate duplicate experiments
implicitly. Correlation maps, multi-gene comparisons and regional aggregation
are outside this first AGEA slice.

The selected design direction is one compressed release metadata bundle,
including all experiment descriptors, statistics and resource integrity, with
shared scientific metadata stored once and one independently fetchable binary
volume per experiment. Measure real source data before implementing the coherent
schema-v1 producer/consumer change. The initial source audit and browser
transport benchmark are recorded in [AGEA evidence](data/AGEA.md).

This supersedes only AGEA's blanket development deferral in D003. AGEA remains
outside launch acceptance. Q19 retains processing, validity and registration
choices; candidate transport evidence is not an approved scientific release or
permission to publish. Preserve the existing renderer, URL and region-panel
contracts. No AGEA-specific runtime schema or fallback is authorized.


## D068 — Preserve intact components with side-specific presentation

Owner agreement recorded 2026-09-06 accepts the recommendations following the
[D066 native component audit](tasks/2026-09-02-native-3d-mesh-components/AUDIT.md).
Use shared-edge connectivity on original GLB indices, without welding. Keep
numerical tolerance small and separate from anatomical movement classification;
its exact value and on-plane behavior still require specification under Q18.

Preserve left-feature/right-anatomy presentation on intact surfaces using each
surface point's original, un-exploded world ML coordinate. Picking selects the
side clicked; hover, selection emphasis and visibility use the same signed
presentation semantics. Explode displacement must not change the side used for
presentation. Do not color a crossing triangle by its centroid or interpolate
left and right colors across the whole triangle: the shader and hit logic must
agree at the original midline without cutting the geometry.

Movement is an explicit component-level assignment, independent of whether the
component spans ML=0. Keep clearly medial components fixed; predominantly
lateral components may move intact using the selected side's grouped radial
explode behavior. Prepare source-bound proposals, review exceptions, and store
accepted assignments and displacement in the immutable pack. A centroid sign,
ML-extent threshold, or browser heuristic must not silently become the accepted
assignment. This replaces the handoff's blanket rule that every spanning
component has zero displacement.

Q18 remains open for exact movement assignments, numerical tolerance and
on-plane behavior. D042 remains the default and rollback authority; this decision
does not select a new pack or authorize publication.

## D069 — Original AGEA values in a registration-provisional local preview

After reviewing the alignment lab on 2026-09-07, the owner requested integration
into the main website. The authorized first deliverable is a working local
preview, not a published scientific release. Preserve the original pinned IBL
experiment catalog and expression bytes: every measured nonnegative voxel,
including zero and label-zero positions, is valid; `-1` means missing. Do not
apply a coarse anatomical outside mask, denoise, impute, aggregate experiments,
or introduce a corrective shift/warp.

Use the unchanged source-loader affine for this explicitly provisional preview
against the website's `allen-ccf-2017` anatomy. The local preview must identify
its provisional registration in catalog, dataset description and provenance;
the candidate reference-space assignment is not approval for publication.
Linear/Full descriptive summaries cover those valid original values. Production
release identity, registration acceptance and display choices remain Q19.

The [owner review](data/AGEA_ALIGNMENT_REVIEW.json) contains five “Looks
consistent” judgments, all saved on the CCF-derived reference-image layer,
without written comments. Actual saved coordinates differ from the labelled
starting presets; use the coordinates as evidence, not the preset names as
certified anatomical locations. This is visual coordinate/rendering evidence,
not independent validation of expression registration or historical atlas vintage.

Original downloaded export SHA-256:
`06edb666d57e5b8506be6cc32c23fe07d6b71f12238d86e0bf530dd5138ae31b`.
The repository copy adds a final newline and preserves the JSON content.
Its automatic `alignment_accepted: false` is retained rather than edited into
an approval claim. D069 authorizes the local integration separately.

## D070 — Accept native 3-D anatomy, movements, boundary, and OIT

On 2026-09-07 the repository owner completed the real native lab review,
approved the whole result, and requested main-website integration. Accept the
exact geometry and all component assignments bound by
[`NATIVE_3D_SELECTION.json`](data/NATIVE_3D_SELECTION.json). This closes Q18
and supersedes D042's default geometry selection, not its pinned source or
immutable rollback evidence.

The selected resource has 966,645 source triangles and 1,140 shared-edge
components from 566 in-scope GLB objects, without cuts, caps, welding,
smoothing, decimation, or invented surfaces. Accept all 539 left, 516 right,
and 85 fixed movements, including the 12 flagged asymmetric cases, exactly
as displayed in the hash-bound review. Retain raw float32 encoding and its
recorded maximum rounding error (0.000244140625 µm), with zero original-ML
side flips and no upgrade LOD.

Presentation/picking/visibility/selection use original decoded ML < 0 for left,
and ML >= 0 for right, independent of explode displacement. The 0.001 µm
classification tolerance is audit-only; do not adjust near-plane geometry or
derive movements from it. The existing weighted blended OIT rendering is
accepted. The owner explicitly waives additional Firefox/Safari checks for
this 3-D selection; this is not a claim those checks passed, nor a waiver of
general launch-browser QA under D040.

Build a separately identified immutable approved pack with unchanged geometry
bytes and complete review/source/build provenance. Configure it as the normal
website's default anatomy, retain D042 and the original review pack, and keep
comparison/review controls in the lab. Artifact maturity remains
validated-real-local until separate publication authorization and preflight.
This approval does not authorize remote scientific-data publication.

## D071 — Serve the atlas under internationalbrainlab.org

The owner selects `ephys-atlas.internationalbrainlab.org` as the production
viewer hostname, replacing `ephys-atlas.iblcore.org` in D059/D060. Retain the
private S3 bucket, isolated environment roots, same-origin CloudFront delivery,
and local publisher architecture. DNS need not move to Route 53.

The owner authorizes local S3 publisher implementation and testing, not a
specific remote upload or infrastructure mutation. DNS administration, staging
hostname, certificate/distribution identifiers, and first staging artifacts
remain Q8 inputs. The proposed staging hostname is
`ephys-atlas-staging.internationalbrainlab.org`, pending owner confirmation.

## D072 — Confirm ephys-atlas.iblcore.org with Cloudflare DNS

The owner confirms `ephys-atlas.iblcore.org` as the production hostname,
superseding D071. `iblcore.org` is active in the owner's Cloudflare account;
its authoritative nameservers are `vern.ns.cloudflare.com` and
`aliza.ns.cloudflare.com`. A scoped token successfully read that zone and
confirmed no existing exact `ephys-atlas.iblcore.org` DNS records. DNS writes
have not been tested or authorized. Gandi registrar access does not require
moving the authoritative DNS away from Cloudflare.

Retain D059's bucket/environment roots and D060's same-origin CloudFront/S3
topology. This authorizes hostname documentation, a read-only AWS audit and
local publishing machinery, not infrastructure creation or data publication.
Staging may use the distribution-generated hostname until a custom name is
selected. Q2/Q5/Q9/Q19 scientific choices remain unchanged.

## D073 — Landing page and viewer routes

The owner selects a lightweight public landing page at `/` and the full atlas
viewer at `/app/`. The landing shares the application's theme and uses actual
reviewed atlas captures, a short introduction and a prominent Open atlas link.
It must not load the viewer runtime or scientific data until the visitor opens
the app. Captures represent their recorded local source and must not imply a
published scientific release or invent anatomical geometry.

Keep About, credits, citation guidance and source links on the landing page.
Link to the existing user guide rather than introducing standalone `/about/`,
`/help/` or `/docs/` pages for this first version. Preserve query-persisted view
state under `/app/`, responsive behavior and accessible navigation.

Both routes remain on D060's one CloudFront/private-S3 origin. Implement and
test local routing, build and publication support before changing CloudFront.
Missing scientific resources remain errors; there is no arbitrary HTML fallback.
This authorizes local design and staging preparation, not infrastructure changes
or public uploads. The first visual design remains open to owner iteration;
Q2/Q5/Q8/Q9/Q19 release and deployment gates remain in force.

## D074 — Authorize initial atlas deployment

The owner approves the landing at `a3a88cd` and authorizes end-to-end staging
and deployment at `ephys-atlas.iblcore.org` after checks pass, without another
routine approval. This is an initial website deployment for IBL review before
wider promotion, not a declaration of a final paper freeze. Public static reads
remain unauthenticated; an unadvertised URL is not access control.

Include the reviewed `2026_W32` channels, existing frozen cluster and legacy
Brain-Wide Map recipes, the reviewed D070 3-D anatomy, and the full AGEA catalog.
Volumes follow real-origin Q5 benchmarking. Preserve pinned inputs, recipes,
source hashes and immutable build identities; rebuild on clean Linux rather
than relabelling existing local artifacts.

The initial default is Ephys Atlas channels, `rms_ap.denoised`, Allen
parcellation and linked 2-D slices. Defaults must remain changeable through
tracked configuration without changing immutable scientific releases. Routine
initial-deployment edition/release naming may be assigned by the implementation;
do not label that edition as the final paper release.

For AGEA, use D069's original expression values, all measured nonnegative
voxels valid (including zero), `-1` missing, no coarse-label outside mask and
the unchanged source affine. The owner approves deployment of this recipe
with provisional processing/registration notes only in Data details. Do not add
provisional labels to the landing, dataset chooser or main viewer. This does
not establish biological registration or close Q19's final scientific review.

Authorized remote changes are confined to dedicated atlas staging resources,
production distribution `ET6VJW8JWAGVR`, and the D059 staging/production S3
prefixes. Preserve the production OAI and all unrelated bucket-policy
statements, domains, DNS records, distributions, IAM permissions and bucket-wide
settings. Scoped access grants needed by this website are authorized. Save
before/after configuration evidence and prepare rollback. Stop for missing
permissions, unresolved failures or a required out-of-scope change; do not
broaden access or modify unrelated resources to work around a denial.

Within that scope, initial staging uses a dedicated OAI instead of the proposed
OAC: the observed shared bucket has no explicit ownership controls, and changing
bucket-wide ownership for OAC is outside authorization. Keep default SSE-S3 and
upload under the bucket account; verify OAI delivery on actual staged objects.
The OAC template remains an alternative for a future separately approved
ownership configuration, not a prerequisite for this deployment.


### Direct first-deployment amendment — 2026-09-08

After discussing whether a separate staging identity is necessary, the owner
accepted proceeding with the existing, unpromoted atlas website as the first
remote validation origin. A separate staging distribution/OAI is optional and
is no longer a prerequisite. Reuse production distribution `ET6VJW8JWAGVR`,
OAI `E359S50BKNNGWZ`, and the exact existing production public prefixes; keep
DNS, ACM, bucket policy and bucket-wide settings unchanged. The earlier dedicated
staging proposal remains available for a later isolated environment.

Publish the approved regional/AGEA releases and packs through the existing
validated transactions, build the site against the published dependency hashes,
and verify actual HTTPS delivery and browser behavior before wider promotion.
Q5 still requires real-origin volume measurements before catalog inclusion.
The implemented benchmark publisher is staging-only: this amendment does not
permit uploading candidates as ordinary production releases or bypassing its
guards. A separately tested, non-catalogued benchmark delivery path at the
existing origin remains implementation work if this direct path is used for Q5.

A direct production router creation attempt was denied for
`cloudfront:CreateFunction` on
`arn:aws:cloudfront::842577843587:function/ephys-atlas-web-v2-production-router`.
No function was created and no distribution or S3 object was changed. This
proves a routing setup permission gap, not denial of all production writes.
See the reduced administrator request in
`docs/publishing/AWS_DEPLOYMENT_ACCESS_REQUEST.md`.


### Access verification after administrator changes — 2026-09-08

The `iblmember` profile now successfully creates, reads, tests and publishes
`ephys-atlas-web-v2-production-router`. All five exact route tests passed;
the LIVE bytes match the committed router. It remains unattached, and fresh
before/after distribution configurations are equal. A single invalidation of
a unique nonexistent audit URL was created and read successfully.

Non-mutating UpdateDistribution and UpdateFunction requests with intentionally
invalid ETags now return InvalidIfMatchVersion instead of AccessDenied. This
supports write authorization; the actual configuration update remains pending.
DescribeFunction and GetDistributionConfig are still denied, but GetFunction
and GetDistribution return the required code/configuration and ETags. They do
not block the direct deployment workflow. Use distribution-local cache settings
to avoid new cache-policy creation permissions in this first deployment.

S3 listing, checksummed private upload/readback and conditional update passed;
public-path conditional probes found no authorization denial. The tiny audit
file is retained under production `_staging/access-audit/`, outside CloudFront's
public grant. No scientific data or site entry has been published. Evidence is
under ignored `artifacts/deployment-direct-20260908/`. No further administrator
request is currently needed; proceed with canonical builds and actual
publication/delivery validation, retaining the existing scientific gates.


### Direct benchmark and publication execution — 2026-09-08

D074's direct-origin validation uses an explicit volume-only candidate
namespace `production/datasets/ephys_atlas_volumes/benchmarks/<candidate-id>/`.
It is public by exact URL for transport measurement, but has no ordinary release
completion record, dataset index, alias or catalog entry. Candidates retain
canonical Linux/current-commit preflight and full byte/graph validation. The
staging-only benchmark flag stays staging-only. A measured transport is built
again under a new immutable production release identity before catalog inclusion.

The optional persistent SDK publisher implements the existing object-store
protocol. Bounded independent transfers within a phase reuse connections;
reservations, public entry manifests, completion records and mutable commits
remain sequential barriers. This changes transport efficiency, not scientific
artifacts, integrity checks or publication semantics. CLI remains available.

The actual production distribution update uses its existing distribution-local
TTL fields (zero for mutable entries, up to one year for immutable assets),
with compression disabled and the tested LIVE router. No cache policy, OAI,
bucket policy, DNS or certificate was created or changed. Saved configuration
evidence is in ignored `artifacts/deployment-live-20260908/`.


## D075 — Select production W26 volume transport

The owner confirms retaining the existing three-orientation, depth-four
`orthogonal_slice_packs` strategy for the first deployment. Real CloudFront
measurements at the deployed `db87240` site confirm that choice and close Q5.
D043 geometry, the pinned W26 source and the reviewed D054 distribution
selection remain unchanged. Do not substitute whole-volume loading, change
resolution/precision or relabel the benchmark candidate.

The [frozen origin benchmark](../benchmarks/rendering/volume-origin-20260908/README.md)
records six worst linked-Bregma features, ten browser-cold trials each under
unthrottled, 20 ms/100 Mbps and 80 ms/10 Mbps profiles: 180 trials total.
All use three initial pack requests, 198,849–212,743 encoded bytes and
2,222,592 decoded float32 bytes. Same-pack slider movement/return makes zero
pack requests. The 41-feature correctness sweep renders every feature and
crosses a pack boundary with exactly one new pack request.

Maximum per-feature startup p95 is 1.151 s, 1.399 s and 2.891 s respectively;
maximum per-feature actual-slider frame p95 is 26.5 ms, 47.7 ms and 90.6 ms,
within the declared 100 ms interaction budget. Transport checks establish
exact encoded hashes, opaque gzip without HTTP Content-Encoding, immutable
cache headers, Range 206 and non-HTML missing-resource denial. These runs are
browser-cold at an edge warmed by preceding runs, not claims of cold CDN edges
or representative mobile hardware. Pack-request-to-render latency includes
network and application work; it is not an isolated decode measurement.

Two earlier findings remain in the evidence. The original site speculatively
fetched two extra packs; `db87240` removed that automatic prefetch before the
passing measurements. An early interaction harness restored the whole URL,
which reloads the dataset session; five constrained-profile URL-restoration
p95 values exceeded 100 ms. The corrected harness drives the actual native
slice slider. The URL-restoration results are retained as separate diagnostics,
not erased or represented as slider latency; no threshold was relaxed.

Build `2026_W26-ibl-review-20260908-v1` on clean Linux `main` with this decision
committed, validate the complete graph and numerical equivalence, and publish
through the ordinary release transaction. Curator promotion adds volumes in
new Ephys Atlas edition `ibl-review-20260908-v2`; the exposed v1 edition mapping
remains unchanged. Channels `rms_ap.denoised` remains the initial default.
This is D074's initial IBL review deployment, not the Q2/Q9 paper freeze.

## D076 — Progressive slice prefetch and updating feedback

The owner approves warming all registered SVG packs progressively after visible
slices are usable: nearby packs first, then farther packs, across the three
orientations. Cache verified compressed bytes with the existing bounded Cache
API policy; persistence remains subject to browser storage availability and
eviction. Foreground navigation takes priority over queued background work.

Volume prefetch remains bounded to the current feature and direction of travel,
using its declared layout. After the first actual slice movement, load the
immediate next pack before a three-pack directional lookahead. Do not start
volume background transfers during initial feature rendering. Repeated input
within one pack must share active work rather than cancel and restart it. Cancel
obsolete work when the feature, dataset, target or direction changes; never
warm whole feature volumes implicitly.
Retain the previous image with an immediate Updating notice while a feature
loads, then clear the notice only when its replacement renders. Failed loads
must clear busy feedback and disclose the failure.

Ordinary slice movement keeps its requested coordinate and retained image
stable without transient loading text. Loads that remain pending for 150 ms
show a spinner in the header's existing fixed activity slot; faster cached
movement stays visually quiet. The spinner clears when the replacement commits
or fails, while failures continue to preserve usable prior pixels and disclose
the error. The foreground spinner uses a high-contrast one-rem ring in that
fixed slot. Directional SVG and volume lookahead requests that continue after a
visible movement commits show a separate `Preparing slices` pill over only the
projection doing the work; it does not alter the coordinate or header layout
and clears when that projection's background request settles or is cancelled.

D075's three-pack startup requirement counts the three visible foreground
planes. Background prefetch begins with interaction and is measured separately;
it is not a fourth required startup request or a reason to reject useful warming. D075's frozen measurements
remain evidence for its original runtime, not measurements of this new policy.
The depth-four scientific release, source values and geometry remain unchanged.

The 2026-09-09 navigation audit refines foreground priority within this policy.
After movement commits inside a resident SVG pack, directional prefetch decodes
the next whole pack instead of re-requesting the next slice from the current
pack. It preempts an active generic background transfer and lets progressive
warming resume afterward. This prevents an opposite-side cache fill from
sharing constrained bandwidth with the pack the user is approaching.

## D077 — Select the processed AGEA successor

The owner identifies the documented IBL post-processed AGEA product as the
intended website dataset and authorizes autonomous candidate implementation on
`feature/shared-atlas-region-contract`. Select the exact public
`gene-expression-processed.bin` object pinned by
[`AGEA_PROCESSED_SELECTION.json`](data/AGEA_PROCESSED_SELECTION.json):
1,384,542,940 bytes, SHA-256
`2c3cabd41a422a449f9ced791ccfc5e0f3b3ff8db328ff970086685aec96d41e`.
Package those upstream float16 bytes unchanged. Do not rerun or approximate the
50-component PPCA reconstruction, bilateral averaging or curtaining correction
during web release construction.

Use `label.npy != 0` as the processed validity domain. Every finite processed
value inside it is valid, including negative, exact `-1`, zero and positive
values. `label.npy == 0` is outside; the processed recipe has no missing
category. This replaces the original value-sentinel policy only for the new
processed recipe. It does not reinterpret or mutate
`agea-original-20260908-v1`.

Retain the loader-derived 200 µm grid, affine and provisional
`allen-ccf-2017` assignment. Processing does not establish biological
registration. Use Linear/Full descriptive distributions with 64 bins over the
valid processed domain and identify the quantity as Allen expression energy
after IBL processing. Preserve all 4,345 experiment identities and duplicate
gene symbols.

Build a new immutable `agea-processed-*` release and retain the published
original release as immutable rollback and source evidence. The audited local
candidate and browser evidence are recorded in
[`AGEA_PROCESSED_REVIEW.md`](data/AGEA_PROCESSED_REVIEW.md). This decision does
not authorize staging, production upload, catalog promotion or mutation of the
live AGEA mapping. Any promotable artifact must be rebuilt and preflighted on
clean Linux `main` from the committed selection.

## D078 — Add exact mapped regional distributions to volumes

The owner approves exact per-region descriptive distributions for AGEA and
ephys scalar volumes. Build them for Allen, Beryl and Cosmos from the pinned
`iblatlas` `BrainRegions` mappings. A regional population contains every valid
voxel whose source annotation maps to that one active mapping member. These
rows are mutually exclusive; do not silently replace Allen mapping membership
with an overlapping ontology-subtree query. Beryl and Cosmos perform their
canonical descendant consolidation through the pinned mapping itself.

Store physical lateralized rows using the IBL convention: negative atlas IDs
are left and positive IDs are right. The browser's logical selection remains
bilateral and displays the exact sum of those rows by default, with explicit
Both, Left and Right analysis choices. Never discard ephys-volume laterality
at build time. Processed AGEA retains the same physical contract, but its UI
defaults to Both and explains that upstream bilateral averaging removes a
biological interpretation from a left/right comparison.

Accept the exact source `label.npy` paired with the official AGEA loader as the
region-assignment authority on the 200 µm AGEA grid. Its values are
`BrainRegions` indices, not Allen IDs: builders map the source index through
the selected pinned mapping and then resolve the mapped `BrainRegions.id`.
Do not independently resample a finer annotation to manufacture replacement
AGEA labels. This resolves Q19 registration for descriptive aggregation while
retaining the source grid's coarse-boundary limitation.

Volume regional distributions are immutable companions to the global
valid-voxel binnings. They reuse each binning's exact raw-unit edges and store
`uint32` rows in `underflow-bins-overflow` layout. Count only voxels valid under
the feature's declared validity contract; outside and missing voxels never
enter a regional population. Record assigned and unassigned valid counts and
fail validation unless global, regional, hemisphere and mapping conservation
rules hold. Regional probabilities normalize within the selected population;
exports retain exact counts, tails, population, mapping and hemisphere.

Implement the contract coherently across schema v1, builders, validators,
HTTP and local readers, fixtures, browser presentation and exports. Fetch
regional matrices lazily; they must not delay initial volume slices. Build new
immutable processed-AGEA and W26-volume successor candidates while preserving
their existing voxel bytes and provenance. This decision authorizes local
candidate work only. It does not authorize upload, catalog mutation, alias
movement, staging or production publication.

## D079 — Publish the processed AGEA and regional W26 successors

The repository owner approves autonomous clean-Linux-`main` rebuild,
production preflight, website deployment, immutable release publication and
catalog promotion for the D077/D078 successors. Publish processed AGEA as
`agea-processed-20260917-v3` and W26 volumes as
`2026_W26-ibl-review-20260917-v2`. Preserve every previously published release
and exposed edition unchanged.

Add a new Ephys Atlas edition that retains the existing channel and cluster
releases and selects the new W26 successor. Add a new Anatomy edition selecting
the processed AGEA successor. Retain the existing Brain-Wide Map project and
release unchanged. Make the new editions the defaults only within their
existing projects; the overall default remains Ephys Atlas channels.

Deploy the backward-compatible site before promoting the new catalog. Publish
release graphs privately and verify their complete remote metadata before the
catalog-last operation. Run all-dataset production-origin QA afterward. If the
promoted site or catalog fails validation, restore the last-known-good site or
catalog through the guarded publication path. This decision closes Q19 and
does not select the later paper freeze governed by Q2/Q9.

## D080 — Use Berlin as the neutral Auto palette

The repository owner replaces the D057 Viridis fallback with Matplotlib's
Berlin palette. Auto still resolves a representation's release-owned
preferred palette first; only representations without a preference, which
currently includes every real channel, cluster, Brain-Wide Map, AGEA and
volume release, now fall back to Berlin instead of Viridis. Viridis and every
other registered palette remain selectable, and explicit URL palettes are
unchanged.

Berlin is diverging by design. It is registered as a plain ramp so it can be
the neutral fallback without a release-owned `diverging_center`: its dark
middle marks the middle of the active colour range, not a scientific center,
and no center is inferred. The D057 rule that palettes classified as diverging
require an explicit finite center is unchanged. Berlin's near-black midpoint
reduces contrast against the dark volume background for mid-range values;
anatomy outlines keep region boundaries visible.

This is a presentation choice only. It changes no release bytes or selection
artifacts and does not resolve Q16's per-feature palette and diverging-center
selections.

## D081 — Separate color mapping from distribution scale

Resolve Auto palette selection in this order: the active representation's
release-owned preferred palette; otherwise Berlin when it declares a finite
release-owned `diverging_center`; otherwise Viridis. An explicit user palette
overrides Auto and remains selected across feature changes, including when a
diverging palette is selected for a representation without a declared center.
In that case render the palette as an ordinary ramp across the active range and
show a visible note that its midpoint is a display midpoint, not a scientific
center. Never infer or persist a scientific center from the data or range.

Range Reset and Range → Auto clear only the manual color interval. They preserve
palette and color-mapping choices. Auto palette remains the explicit palette
reset action.

Keep the release-owned distribution axis (`linear`, `log`, or `symlog`) distinct
from client-side color mapping. Color mapping defaults to Match distribution
axis, preserving current behavior, and may be explicitly set to Pseudo-log. The
pseudo-log mapping is smooth and zero-safe, has a user-visible strength
parameter, and persists with its mode in URL state. It maps each raw value
through `asinh(value / transition)`, with transition equal to 1%, 5%, or 20%
of the active color-range width for Strong, Medium, or Gentle respectively.
It is a presentation
transform only: do not alter release data, scientific thresholds, source
observations, or histogram binning. Pseudo-log requires no release/schema
change and must not replace a release-owned Signed-log threshold.

Global, selected-region, and compact histograms continue to use their exact
release bins on the selected distribution axis. Changing color mapping does not
rebin, warp, or otherwise change histogram counts or bin edges. In the compact range widget,
sample the color gradient at the raw values represented by positions on the
distribution axis so the gradient, histogram, and range handles stay aligned.
The standalone colorbar uses the active color mapping and labels ticks in raw
feature units, positioned through the inverse mapping. Make the active color
mapping and distribution axis legible together in the UI.

This is browser presentation state, not scientific metadata. It changes no
immutable release bytes and does not resolve Q16's real-feature preferred
palette or center selections. Preserve D050's exact release-owned histograms,
population counts, and selected distribution-axis behavior; this decision
supersedes only the assumption that the distribution axis must always control
color mapping.

## D082 — Replace region selection on plain click

Prioritize sequential region exploration: plain clicks select only the clicked
region, replacing the existing selection. Clicking the sole selected region
keeps it selected. Ctrl-click (Cmd-click on Mac) toggles membership without
clearing other regions. Apply this consistently to the region list, registered
slices, Top/Swanson and optional 3-D, using the existing shared logical IDs and
selection actions.

Expose a visible **Select multiple** checkbox in Regions, with a concise
modifier-click hint. This session-only mode toggles regions without modifiers
across every selection surface, including touch and Enter/Space activation.
Keyboard modifiers must be retained during region activation. Arrow-key
navigation does not select. Keep explicit clear/remove controls and first-
selection ordering. Selected IDs remain URL-persisted; the interaction mode
resets on reload and does not change scientific data or coordinate contracts.

## D083 — Conservative Umami analytics

Use the owner's Umami Cloud website to measure capability adoption on the
production site. Send one manual pageview for `/` or `/app/` and at most one
each of `data_loaded`, `exploration_started`, `comparison_used`,
`share_copied`, `download_started` and `local_imported` per viewer document.
The counting unit is a page load, not an identified user or Umami session.
Reloads and additional tabs count again; retained documents retain their limits.

Disable automatic tracking and load the script only in production builds on
the exact HTTPS production hostname. Use explicit sanitized payloads with fixed
routes/titles, source referrers without private paths, and no query/hash state,
custom properties, local identifiers, filenames, search text or error messages.
Do not identify users or persist analytics queues. Respect tracker opt-outs.
Analytics failures must not block exploration, imports, sharing or downloads.

Data availability does not claim first-frame rendering. Comparison use requires
an open regional comparison with at least two rendered region rows. Sharing
requires successful clipboard copying; downloads measure initiation; imports
measure successful validated storage. Automatic defaults, URL hydration,
reconciliation and retries are not deliberate exploration. Defer additional
events and campaign attribution until there is a concrete measurement need.
See [analytics contract and verification](frontend/ANALYTICS.md).

## D084 — Parent rows navigate the region tree

In Regions, clicking a non-leaf row or pressing Enter/Space expands or collapses
its children, matching the existing chevron. This includes hierarchy-only
containers. Modifiers and Select multiple do not turn parent activation into
selection. Leaf mapping members retain D082's replace/toggle behavior; arrow
navigation and branch state remain unchanged.

Determine non-leaf status from the complete current-parcellation hierarchy,
independent of search matches or collapsed descendants. Value ordering remains
a flat ranking of mapping-member leaves, so sorting cannot make an anatomical
parent selectable. Search retains its existing visibility behavior through
collapsed ancestors. Parent expansion is navigation, not the D083 exploration
event.

This supersedes D082 only for activation of non-leaf rows in Regions. It does
not alter scientific mapping membership, feature aggregation, brain-view
selection or URL-restored selection; existing selected parents remain
removable using the selection controls. No automatic selection of descendants
or parcellation change is introduced.

## D085 — Optional automatic region slice navigation

Selecting a region moves the linked coronal, sagittal and horizontal slices to
show that region when **Auto-slice** is enabled. Default it on and expose the
checkbox in Regions with a visible hint explaining how to keep slices fixed;
include the setting in URL-v4 state and both representation tours. Switching
it on affects subsequent selections, without changing restored coordinates.

Find the nearest existing display plane containing the logical mapped region
in each projection using verified registered SVG path identities. Keep a native
coordinate when its current display plane already contains the region. Resolve
equal-distance ties to the lower index. The three resulting native coordinates
update the one shared cursor atomically; this is a visibility aid, not a
scientific centroid or a guarantee that the crosshair lies inside the region.
Never use feature values, static-map coordinates or optional 3-D centroids.

Cache small presence sets for inspected slices, reuse existing verified pack
transport and bounded decoded caches, and scan at most one plane per projection
concurrently. Missing coverage in any projection leaves all slices fixed with
an explicit explanation. Lookup failures offer retry by reselecting the region.
Subsequent selections, manual navigation, disabling the setting, context
changes, history restoration and teardown cancel pending work. Deselection,
branch expansion and URL hydration do not trigger automatic movement. Existing
immutable packs and scientific grid contracts remain unchanged.

## D086 — Compact region controls and interior Auto-slice

Replace D085’s checkbox/hint rows and D082’s multiple-selection checkbox with
compact icon buttons alongside fold/unfold. Use stable accessible names,
`aria-pressed`, active styling and state-aware tooltips on hover/focus; Escape
dismisses the tooltip. Keep pending lookup announcements accessible without
adding a toolbar row, and expose errors visibly.

Replace independent nearest-visible-plane searches with one native 10 µm
interior point nearest the centroid of all occupied voxels of the exact signed
mapped region. A candidate must remain in that same region at the crosshair on
each snapped sparse display plane, and the region identity must exist in each
verified SVG fragment. Resolve equal distances by AP, then ML, then DV. Commit
the three coordinates atomically. This is a navigation aid, not a scientific
feature statistic. Preserve hemisphere identity and current parcellation.

Generate a small immutable navigation companion with the pinned bilateral LUT,
signed atlas catalog and existing projection pack. Bind it to the exact pack
manifest SHA-256, reference space, native grid and affine; verify binary bytes
before decoding. Keep existing geometry and scientific releases immutable.
Hierarchy-only rows without native voxels and regions without a display-eligible
interior point return unavailable and keep slices fixed with an explanation.
Retain D085’s default, URL persistence, cancellation and hydration behavior.
See [region navigation](rendering/REGION_NAVIGATION.md) for generation and evidence.

## D087 — Add quantile color mappings

On 2026-10-01 the repository owner reviewed a local prototype against real
channel and encoding-volume releases and accepted two further D081 color
mappings, Quantile uniform and Quantile Gaussian. They spread the palette by
value rank: Quantile uniform maps each value through the empirical CDF `F`;
Quantile Gaussian maps it through `Φ⁻¹(F)`, so the color distribution
resembles a standard normal and tails remain distinguishable. The selected
mode persists as `cmapscale=quantile-uniform` or `quantile-gaussian`.

The browser derives `F` as a monotone piecewise-linear map from the data the
release already serves:

- regional representations use mid-rank knots of the finite values of the
  colored regional statistic, extended to the full-domain observation-histogram
  extent with half of the unobserved tail mass on each side;
- volume representations use the exact cumulative fractions at the edges of
  every full-domain valid-voxel binning, merged, with probabilities clipped to
  `[1e-6, 1 - 1e-6]`, and are linear inside each bin.

These maps normalize colors within the active color range only. As D081
requires, global, selected-region, and compact histograms keep their exact
release bins on the selected distribution axis, and quantile maps are never a
distribution axis, a release-declared scale, or schema content. When fewer
than two distinct finite values exist, colors fall back to the distribution
axis. This is presentation state only: it changes no immutable release bytes,
estimates no scientific threshold, and does not resolve Q16. A future
release-owned quantile table would need its own decision and schema change.

## D088 — Relax D062: release builds and publication may run on macOS or Linux

Owner direction recorded 2026-10-07. D062's rule that only Linux may build,
preflight and publish production releases is withdrawn. `tools.release_preflight`
and the S3 publish and catalog commands no longer require a Linux host or Linux
provenance. They still require clean `main`, a builder commit equal to the
checked-out commit, immutable non-candidate non-local release IDs, a complete
schema-v1 graph, and builder environment provenance (OS, machine, Python,
NumPy) equal to the publishing host. Historical releases may keep their
recorded environment for catalog compilation. Small numeric or raster
differences between hosts are accepted; the recorded environment keeps them
auditable. Projection and mesh pack builds, the site build and CI deployment are
unchanged and remain Linux, and canonical screenshot pixels remain Linux-only.

## D089 — W39 channel, volume and edges release selections

Owner direction recorded 2026-10-07. The next production channels release is
the `ea_active` `2026_W39` snapshot, published denoised-only, so its feature IDs
carry no `.raw`/`.denoised` suffix (for example `rms_ap`, not `rms_ap.denoised`)
and the default feature and deep links change accordingly. The W32 reviewed
display (D050/Q14) is carried over only for features whose W39 distribution is
comparable (IQR ratio 0.8-1.25 and median shift below 0.25 IQR): `alpha_mean`
and `alpha_std` keep their focused domain, as do `psd_residual_gamma` and
`psd_residual_lfp`. `depolarisation_slope`, `recovery_slope`,
`repolarisation_slope` and `tip_val` changed scale by about 1e5, `spike_count`
shifted population, and `channel_labels` is categorical, so these use neutral
linear/full. CSD features were compared across W37, W38 and W39, did not change
scale, and use neutral linear/full like all new features. Six W32 features
(`peak_time_secs`, `peak_val`, `recovery_time_secs`, `tip_time_secs`,
`trough_time_secs`, `trough_val`) are absent from W39 and are not published.
Volumes reuse the reviewed W26 display for shared features and neutral
linear/full for the 8 new ones; the geometry is the unchanged native 50 um Allen
grid. Selections: `docs/data/CHANNELS_2026_W39_DISTRIBUTION_SELECTION.json`,
`docs/data/VOLUME_2026_W39_*_SELECTION.json`. Eigenmodes and the W26
interpretable remap are not published.

## D090 — MERFISH class and lipid volume releases

Owner direction recorded 2026-10-07. The MERFISH cell-class volume (denoised
`label='processed'`, all 34 classes, non-neuronal included) and the Lipid
Brain Atlas (173 lipids, no reliability filter) are published as production
releases built by `tools/genomics_volumes.py` on the 200 um AGEA loader grid with
the hash-pinned D078 label volume and the shared regional-distribution recipe.
The staged volumes were reproduced bit-for-bit from iblatlas `main` commit
`3b4a73f` (clean, no uncommitted paths), which is now the recorded scientific
code; no iblatlas package release is required. Display is the neutral
Linear/Full baseline with no feature-specific review. The catalog groups them
as a `genomics` project (AGEA and MERFISH) and a `lipidome` project.

## D091 — Contextual region search and sibling range selection

Owner approved the interaction plan on 2026-10-08. Remove Explore from the
landing navigation. In Regions, Shift-left-click adds the inclusive range of
visible selectable leaf siblings between the most recently selected region and
the clicked leaf, in displayed order. Both endpoints must share the same real
parent; an invalid anchor or different parent does nothing. Repeated range
selections retain the anchor. Apply a range in one selection transition and
perform Auto-slice only once, to the clicked endpoint. D084 branch activation
and existing Ctrl/Cmd and Select multiple behavior remain effective.

Search retains every direct match's ancestor path and descendant subtree,
highlights the matching substring in acronyms and names case-insensitively,
and opens matched branches and the paths required to keep every highlighted
row visible. Other branches start folded and can be expanded manually. Use
the anatomical hierarchy temporarily during search, restoring prior folding
and value ordering on clearing. Count direct matches separately from context.
This replaces D084's earlier search visibility behavior only.

Every finite regional statistic, including zero, gets a read-only miniature
colorbar using the active feature palette, effective color range and mapping.
Use a vertical black tick with a white outline instead of a circular thumb.
Expose exact values and clipping in tooltips; clamp out-of-range ticks to an
edge. Missing values remain absent, and volume mode does not invent regional
statistics. These are client presentation changes, with no scientific release
or coordinate changes.

## D092 — Subdued regional value indicators

Owner review on 2026-10-08 found D091's full-brightness miniature ramps too
prominent. Reduce them to 44 by 3 pixels with 28% background opacity, and use
2-by-7-pixel ticks colored by the actual scalar colormap at each region's
value. Keep the tick at full color strength with a subtle outline, independently
of the subdued background. A thin neutral outline around the full track makes
dark palette endpoints visible against the application background without
brightening the ramp. Preserve the shared range/mapping and clipping
semantics. Names without finite values become more subdued and disclose the
unavailable statistic on hover, while branch controls stay usable. This refines
D091's visual treatment only and does not invent missing scientific values.

Owner clarification: volume features keep all region names at normal strength,
including hierarchy containers. Fading for absent feature summaries applies to
regional mode only; volume mode does not define these summaries and must not
suggest that its anatomy regions are unavailable. Do not show missing-statistic
tooltips while loading or in anatomy-only volume mode.

## D093 — Transparent per-view image downloads

Date: 2026-10-13. Status: accepted by the repository owner.

Place an image download control next to maximize in each orthogonal view and
the active Top, Swanson or 3D secondary view. Offer self-contained SVG and
transparent PNG for 2D views, and transparent PNG for 3D. SVG preserves region
paths as vectors and embeds a visible volume as native-resolution PNG pixels
using the registered placement, flips and opacity. The bitmap does not become
vector data. PNG flattens the visible image layers with a 2400-pixel longest
edge independent of the current 2D panel size; 3D renders a fresh offscreen
image at that resolution while preserving its current camera framing.

Preserve colors, visible layers, opacity and selected-region emphasis. Exclude
panel backgrounds, controls, crosshair guides and transient hover effects.
Colorbars are optional and off by default, and are available only where the
view displays the feature coloring. Loading or failed retained views cannot
export stale images. Filenames identify the dataset, immutable release,
feature, representation, statistic, parcellation, view and native slice index
where applicable. This is a presentation export; source values and immutable
scientific artifacts remain unchanged. This approval does not authorize a push
or publication.

## D094 — Restore Brain-Wide Map discovery

Owner direction on 2026-10-13 restores the `brainwide-map` project,
`ibl-review-20260908-v1` edition and `brainwide_map` dataset selecting the
existing `legacy-v1-1d908bea-ibl-review-20260908-v1` release. Commit `8cedce8`
removed both project and dataset on 2026-10-07. The W39 deployment record calls
that removal an owner decision, but this restoration supersedes that recorded
catalog outcome. BWM is a distinct task-response dataset under D038 and the
launch specification, rather than redundant ephys channel/volume measurements.

Keep all seven currently catalogued datasets, historical releases and editions,
and the W39 Ephys Atlas channel default unchanged. Restore discovery only;
never rebuild or alter the existing BWM scientific bytes. This authorizes the
local restoration and safeguards. Production catalog promotion and a push
remain separate actions; do not claim live restoration before verifying them.

## D096 — Reject unintended catalog removals

Catalog promotion must compare the candidate with the current public catalog
before any catalog/history write. Projects, datasets, release entries and
editions cannot disappear by omission. Both filesystem and S3 publishers use
one inventory comparison. Additions and default changes remain permitted;
existing edition mappings and immutable release bytes retain their own guards.

An intentional retirement requires a reviewed administrative record with the
exact canonical baseline catalog SHA-256, complete removed-identity inventory,
reason and decision reference. The S3 command accepts a tracked record via
`--retirement`; there is no generic allow-removals switch. A stale, incomplete
or broader record fails. S3 history records the transition and retirement;
local promotion audit records the retirement. The conditional catalog write
still binds the comparison to the same generation and rejects concurrent wins.
This administrative record does not change schema v1 or scientific metadata.

Production browser QA asserts the expected discovery inventory independently
of the live catalog before iterating through discovered datasets. Live/site
checks use the verified tracked publication snapshot; proposed-catalog checks
use the reviewed curator configuration. Optional site-compatibility candidate
checks also reject unacknowledged omissions from the pinned baseline.

## D097 — One-click image downloads and format menu

Date: 2026-10-13. Status: accepted by the repository owner.

Replace the image-export modal with a split button beside maximize. The primary
icon immediately downloads the preferred format for the current view: SVG for
regional maps and registered composites, PNG for 3D and volume-only images with
neither anatomy outlines nor anatomy colors. The adjacent arrow opens a small
nonmodal menu offering SVG/PNG downloads with brief descriptions and an optional
colorbar checkbox. The checkbox is off by default and retains its preference
for that control during the viewer session. Format actions download directly;
the primary action continues to choose the best format for the visible layers.
Preserve D093 transparency, resolution, registration, selection and provenance
behavior. No push or publication is authorized.

## D098 — Omit selection borders from 2D downloads

Date: 2026-10-13. Status: accepted by the repository owner.

Export orthogonal, Top and Swanson images without selected-region borders or
halos, in both SVG and PNG. Preserve ordinary anatomy boundaries and feature
fills. Remove selection and hover classes only from the export clone before
resolving its stylesheet presentation; live selection, shared state and URL
selection remain unchanged. This replaces D093's preservation of 2D selection
emphasis; the existing 3D presentation and all other export behavior remain.


## D099 — Docked region inspection and compact feature summary

Accepted owner direction (2026-10-13): remove the large pointer-following region
and voxel tooltip from anatomy. Use a separate Region info card above the
Visualization settings header. The sidebar hide arrow sits at its top edge,
with a transparent resting background matching the Region info header. Reserve 12rem for it on wide desktops, with
internal scrolling so hovering never moves the settings. Hover shows the
inspected region or voxel; leaving restores selected-region information.
Multiple selections show a count and a scrollable acronym/value list. With no
selection, retain the last inspected sample with an explicit label so its
details can be read after moving the pointer. Feature, mapping, navigation,
and loading changes discard stale inspection. Outside-volume samples remain
suppressed.

When the right sidebar is unavailable or collapsed, or a view is maximized,
place a compact acronym/value strip below the visible view. Clicking, tapping,
or keyboard activation expands its full details without covering anatomy.
Touch selection supplies region information without requiring hover. When
multiple views are visible without the sidebar, reserve strip space in each
so moving inspection does not move anatomy beneath the pointer. No
position preference is added in this first iteration.

Selected regions visible in each 2-D projection retain small acronym labels,
using the largest visible fragment in the feature hemisphere when available.
Labels anchor to the actual SVG contour rather than the bounding box, with
bounded collision placement, and do not participate in pointer picking or
image exports. Explicit Locate retains its temporary ring. Hover
shows only a subdued acronym near the cursor; full details stay in Region info.

Put Feature summary in a full-width collapsible row beneath both context
columns and above Compare selected regions. Default it to expanded, with
compact statistics in its header and full description and volume validity
counts inside. Remove Summary from the secondary view selector; Top, Swanson
and 3-D retain their existing view and URL behavior. Obsolete
`secondary=summary` values use the normal invalid-tab fallback to Top.

The owner subsequently authorized semantic commits and a push to `main` after
verification. Site publication follows the automatic deployment workflow.

## D100 — W42 channel and W46 volume and edges release selections

Owner direction recorded 2026-11-13. The production update publishes the
`ea_active` `2026_W42` channel snapshot denoised-only with the D089 display
carried over by feature id (`docs/data/CHANNELS_2026_W42_DISTRIBUTION_SELECTION.json`),
and a new `2026_W46` encoding volume and its edges. The volume is predicted on
the native 50 um Allen grid by paper-ephys-atlas
`scripts/generate_dense_ephys_atlas_50um.py` with the `ea-encoder-channel`
`0.0.1` release (Hub commit `fe7b3cba`; trained on the 2026_W42 features
without the insertions the ibleatools 0.13.0 automatic QC marks bad),
converted to the dense NPZ by the release runbook and published under
`aggregates/atlas/encoding_volumes/ea_active/2026_W46/`. Edges use the
`ephysatlas.edges.compute_edges_volume` defaults. Volume display, geometry and
regional distributions are unchanged from W45/W39; the edges range is the 1st-99th
percentile of the W46 in-brain values. Builds pin ibleatools `647d7ba` and
iblatlas `b88da5d`. Everything else in the catalog stays as it is.

Brain-Wide Map stays out of this promotion by owner decision (2026-11-13),
matching the live catalog. The tracked curator configuration drops the D094
restoration, which therefore remains unpromoted.

The unpromoted 2026-11-04 releases (`2026_W42-ibl-review-20261104-v1`
channels, `2026_W45-ibl-review-20261104-v1` volumes,
`2026_W45-edges-ibl-review-20261104-v1` edges) were built at an unpushed
builder commit and never entered the catalog. By owner instruction their
objects, staging plans and dataset-index entries were deleted from the
production root on 2026-11-13; no published catalog generation referenced
them. This is a one-off exception to archive-not-delete.

## D101 — Restore Brain-Wide Map after D100

Owner direction on 2026-11-26. D100 dropped the D094 Brain-Wide Map
restoration from the tracked curator configuration on the premise that BWM was
redundant with Ephys Atlas. That premise was wrong: BWM is not a strict subset
of the Ephys Atlas project and carries the Brain-Wide Map paper task-event
decoding results (D038). This decision reverses D100's BWM exclusion only.

Restore the `brainwide-map` project, `ibl-review-20260908-v1` edition and
`brainwide_map` dataset selecting the existing
`legacy-v1-1d908bea-ibl-review-20260908-v1` release, exactly as in D094. Its
published manifest is still served with the catalogued SHA-256
`ae03114ff1544c91a27b7d3ad9cc2fc06d690cb4bfcc93a5d9a495fe919fdb6a`; never
rebuild or alter its scientific bytes. Keep every project, release, edition and
default of the live W42/W46 catalog (`058aab71…`) unchanged. Production catalog
promotion and site-descriptor synchronization remain separate actions; do not
claim live restoration before verifying them.

## D102 — Region-pair crossplot z-scores against the full observation population

Owner direction on 2026-11-26 for the region-pair crossplot prototype (PR #22).
Both axes use one normalization per feature: z = (regional mean − population
mean) / population SD, where the population is every finite source observation
of the release (the statistics document's `global` count, mean and
population SD, `ddof=0`), not the spread of regional means. When `global` is
absent, the same moments are pooled exactly from the release's disjoint
regional rows. Error bars are ±1 SEM from the region's sample SD and treat
channels as independent. Cohen's d uses the pooled within-region sample SD;
when both regions are constant but differ, d is undefined, labelled as such
and ranked after every finite effect.

This answers Q17's "source observations versus regional summary population"
for this crossplot only. It does not resolve Q17 for the multi-feature
comparison workspace (QC inclusion, transforms, weighting and immutable
normalization parameters remain open there).

## D103 — ElectRA product branding

Date: 2026-11-25. Status: accepted by the repository owner.

The product and scientific project are named **ElectRA**, expanded as
**Electrophysiology Reference Atlas** on first mention. Preserve this exact
capitalization in the landing page, viewer, help, and video presentation.
The existing Ephys Atlas project is presented as ElectRA, with descriptive
dataset names such as Channels, Clusters and Encoding volumes. Brain-Wide Map,
Genomics and Lipidome keep their separate source identities.

This is a presentation change: existing URLs, catalog IDs, immutable releases,
scientific provenance, source attribution and licenses remain unchanged.
Historical titles are mapped in the browser rather than editing published
scientific artifacts. The existing abstract product favicon is retained.

Authorized implementation is limited to the website and the two paper videos,
including their tests, screenshots and supporting media documentation. The
manuscript and paper figures are outside scope. Website work uses the dedicated
`branding/electra` branch; video work uses the existing
`paper-ephys-atlas` `feature/datoviz-media` branch. Push, merge and production
publication are separate from this local implementation.

## D104 — electra.iblcore.org primary hostname

Date: 2026-12-09. Status: accepted by the repository owner.

Following D103, `electra.iblcore.org` becomes the primary site hostname. The
existing CloudFront distribution `ET6VJW8JWAGVR` serves both
`electra.iblcore.org` and the former D072 hostname `ephys-atlas.iblcore.org`
under one ACM certificate covering both names. DNS remains in Cloudflare
(DNS-only CNAMEs to the distribution).

`tools/deployment/site-router.js`, attached only to the default behavior,
answers former-host requests with a permanent redirect to the same path and
query on the primary host; browsers keep the fragment, so shared view links
continue to work. Data behaviors (`catalog.json`, `datasets/*`, `atlas/*`,
`site/builds/*`) do not run the router, so immutable data URLs recorded in
provenance and development bundles remain valid on both hosts without
rewriting published artifacts. Analytics counts only the primary host. CI
deployment checks and production verification target the primary host.

## D105 — Land on the encoding volumes

Date: 2026-12-09. Status: accepted by the repository owner.

The voxel-scale encoding volumes are the primary entry point, ahead of the
regional channel summaries. The Ephys Atlas curator `default_dataset` becomes
`ephys_atlas_volumes`, and the site `default_view` points at that dataset's
default-edition release in the `volume` representation. `default_view` now
requires an explicit `representation` (`regional` or `volume`) that the site
build passes to the browser as `VITE_DEFAULT_REPRESENTATION`, so the landing
URL carries no `repr` override. The starting feature stays `rms_ap`.

The approved pre-launch reset applies: links without `repr` or `dataset`
parameters now resolve against the volume default. The browser code default
(`DEFAULT_VIEW_STATE`) is unchanged; production landing is site-bound.

The live catalog snapshot still lists `ephys_atlas_channels` as the project
default until the next catalog promotion compiles the updated curator input;
the site-bound landing view takes effect with the next site deployment. The
catalog promotion is packaged with the next channel and volume releases.

## D106 — Symmetric Auto range about a declared diverging center

Date: 2026-12-09. Status: accepted by the repository owner.

When a representation declares a finite release-owned `diverging_center`, the
data-derived Auto color range (volume value range, regional global q05/q95, or
statistic extrema) is widened to `[center - h, center + h]`, where `h` is the
larger distance from the center to either bound. Equal distances from the
center then receive equal color contrast and the colorbar is symmetric. A
manual range and a release-declared `range` are explicit choices and are used
verbatim. The rule is keyed to the declared center, not the selected palette,
and introduces no inferred center: D057 and D081 are otherwise unchanged.

The owner selects Berlin with `diverging_center: 0` for `polarity` and
`slowness_s_per_m` in both the channel and volume datasets. No other feature
is centered. These choices take effect only through new versioned selection
artifacts and new immutable releases, packaged with the next release; Q16
remains open for that recording.

## D107 — W50 channel, volume and edges release selections

Date: 2026-12-12. Status: accepted by the repository owner.

The next releases are built from the public `ea_active` `2026_W50` sources:
the denoised channel features (channels follow the Alyx alignments; the
units-only insertions are dropped), and the encoding volume and edges
generated with `ea-encoder-channel` 1.0.0. They are recorded in new selection
artifacts; the W42 and W46 ones are unchanged.

- `CHANNELS_2026_W50_DISTRIBUTION_SELECTION.json` and
  `VOLUME_2026_W50_DISTRIBUTION_SELECTION.json` carry the W42 and W46 displays,
  with `colormap: "berlin"` and `diverging_center: 0` for `polarity` and
  `slowness_s_per_m` (the D106 owner selection). Auto therefore shows them on a
  symmetric range about 0. Polarity is almost always negative (in W50, under
  4 % of channels and no volume voxel are positive), so it uses mostly the
  negative half of the palette; the owner keeps it centered because its sign
  is meaningful.
- `VOLUME_2026_W50_EDGES_DISTRIBUTION_SELECTION.json` keeps the W46 recipe, with
  the range re-measured as the 1st-99th percentile of in-brain values,
  `[0.494, 4.211]` (the same computation reproduces W46's `[0.505, 4.215]`).
- The volume and edges geometry selections keep the Allen 50 um grid and record
  the W50 public-bucket source identities.

The Python schema validator now requires a center for a preferred `berlin`
palette, as it did for `coolwarm` and as the builder and the browser
validator already did. This resolves Q16 (moved to `RESOLVED_QUESTIONS.md`).
