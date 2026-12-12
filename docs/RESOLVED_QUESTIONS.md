# Resolved questions

Status: accepted resolution index.

This compact index preserves stable Q identifiers after they leave
[`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md). Decisions, selection artifacts, and
linked evidence remain the authority; this file does not rewrite their history.

| ID | Resolution | Authority and primary evidence |
| --- | --- | --- |
| Q1 | Publish raw and denoised channel variants as separately identified features; raw remains the audit/reference layer. | D020; [`data/CHANNELS_RECIPE.md`](data/CHANNELS_RECIPE.md) |
| Q3 | Use the explicit `inside` channel population, per-feature finite observations, no extra physiological QC/clipping/replacement, and left-folded aggregation. | D020; [`data/CHANNELS_RECIPE.md`](data/CHANNELS_RECIPE.md) |
| Q4 | For the exact checksummed W26 50 µm object, use all-forward ML/AP/DV axes, integer indices at voxel centers, the D043 affine, `0.0` outside sentinel, and nonfinite missing policy. | D043; [`data/VOLUME_2026_W26_GEOMETRY_SELECTION.json`](data/VOLUME_2026_W26_GEOMETRY_SELECTION.json) |
| Q5 | Use depth-four orthogonal slice packs for the pinned W26 source. The owner retains this strategy; the 180-trial CloudFront slider matrix and 41-feature correctness sweep pass. Build a new production release, preserving D043 geometry. | D075; [origin benchmark](../benchmarks/rendering/volume-origin-20260908/README.md) |
| Q6 | Use all rows from the content-addressed `ibl_neuropixel_brainwide_01/clusters.table.pqt` snapshot and all 14 approved original scalar features/units. | D038, D044; [`data/CLUSTERS_CATALOG_SELECTION.json`](data/CLUSTERS_CATALOG_SELECTION.json) |
| Q7 | Preserve the five checksummed Beryl-only legacy website Parquet families as a legacy snapshot, not a regenerated paper release. | D038; [`data/PROVENANCE.md`](data/PROVENANCE.md) |
| Q8 | Use the existing v2 CloudFront distribution `ET6VJW8JWAGVR`, OAI and private production prefix at `ephys-atlas.iblcore.org`; direct initial publication, routing/cache and private boundary checks are verified. No separate staging identity is required. | D059/D060/D072/D074; [initial deployment](publishing/INITIAL_DEPLOYMENT_20260908.md) |
| Q10 | Use the committed immutable generated registered geometry/projection pack; do not contact the legacy host at runtime. | D023, refined through D031/D034/D035 |
| Q11 | Keep automated Chromium and require a documented manual Firefox/Safari release matrix; automated Firefox/WebKit CI is not required. | D040 |
| Q12 | Use the pinned GLB source without smoothing/decimation/voxel replacement or upgrade LOD. D070 selects native intact geometry; D042 cut/cap geometry remains rollback evidence. | D042/D070; [`rendering/3D_SELECTED_ASSET.md`](rendering/3D_SELECTED_ASSET.md) |
| Q13 | Retain exact legacy Top and authorize the pinned Top/Swanson byte sequences under the committed MIT notice. | D049; `LICENSES/IBL-EPHYS-ATLAS-V1-STATIC-ASSETS-MIT.txt` |
| Q14 | Use the complete owner-reviewed 155-feature distribution selections: accept 34 audited policy-v1 proposals and retain 121 existing choices unchanged, with exact representation-specific scales, thresholds, domains, bounds, and preferences frozen in the four selection artifacts. | D054; [`data/Q14_DISTRIBUTION_REVIEW_2026-08-29.json`](data/Q14_DISTRIBUTION_REVIEW_2026-08-29.json); [`data/DISTRIBUTION_AUDIT_EVIDENCE.md`](data/DISTRIBUTION_AUDIT_EVIDENCE.md) |
| Q16 | Berlin with `diverging_center: 0` for `polarity` and `slowness_s_per_m` in the channel and volume datasets; no other feature is centered, and no center is inferred from names or signs. | D106/D107; [`data/CHANNELS_2026_W50_DISTRIBUTION_SELECTION.json`](data/CHANNELS_2026_W50_DISTRIBUTION_SELECTION.json); [`data/VOLUME_2026_W50_DISTRIBUTION_SELECTION.json`](data/VOLUME_2026_W50_DISTRIBUTION_SELECTION.json) |
| Q18 | Accept every source-bound movement assignment in the reviewed native pack (539 left, 516 right, 85 fixed), including all 12 flagged cases; original decoded ML < 0 is left, exact zero is right, 0.001 µm tolerance is audit-only with no geometry adjustment. | D070; [`data/NATIVE_3D_SELECTION.json`](data/NATIVE_3D_SELECTION.json) |
| Q19 | Publish clean-Linux-`main` rebuilds of the D077 processed AGEA and D078 regional AGEA/W26 successors, retain prior releases and editions, and promote new immutable project editions only after complete remote verification. | D079; [`data/AGEA_PROCESSED_SELECTION.json`](data/AGEA_PROCESSED_SELECTION.json); [`data/VOLUME_REGIONAL_DISTRIBUTION_SELECTION.json`](data/VOLUME_REGIONAL_DISTRIBUTION_SELECTION.json) |

Q2 and Q9 remain open for the paper freeze.
