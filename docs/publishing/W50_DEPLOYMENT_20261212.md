# W50 channels, volumes and edges deployment

Status: complete on 2026-12-12.

The D107 selection is live at <https://electra.iblcore.org>. It publishes the
`ea_active` `2026_W50` channels, encoding volume and edges as immutable
releases, and promotes one catalog change that adds them as the Ephys Atlas
default edition `ibl-review-20261212-v6`. Every earlier release and edition
remains in the catalog. The same promotion makes the volume the landing
dataset (D105).

## Published identities

| Artifact | Identity | Manifest SHA-256 / transaction |
| --- | --- | --- |
| Channels | `2026_W50-ibl-review-20261212-v1` | `09a3ffad2d02e903bcbca0b09ede4a875604d19d467697e54234470252772413`; transaction `46a378b2af37bb8988f260edd061a6c4bda5b7ab95a846f2c008a2e41f089fb6` |
| Volumes | `2026_W50-ibl-review-20261212-v1` | `7c572842e129cce85751d88a09c4dd7e925873a582569830618168742609f049`; transaction `00eda94c7818088ade1425e2722d97058fe89f94a1679ee50ae37bf0239fa9bc` |
| Edges | `2026_W50-edges-ibl-review-20261212-v1` | `9fe4f5fb7807e9589ebbb31f6a39a39e0693c311f893e5cdbad955e110f2fc3d`; transaction `ad3064d664244acbd9c18c71821de81caf8de85d10d7ad37e30206e2284804e2` |
| Catalog | `d72187655d744742b7088db82d17bcd4` | `ecc2b4c7765a9f2675fe0095d297dedbf9ff09fa4c571b2e8cb9381971863a5d` (11,244 bytes) |

## Sources and builds

| Release | Source | Vintage |
| --- | --- | --- |
| Channels | `s3://ibl-brain-wide-map-public/aggregates/atlas/features/ea_active/2026_W50/agg_full/` | W50, denoised-only |
| Volumes | `.../encoding_volumes/ea_active/2026_W50/brainwide_ephys_atlas_50um.npz` (`d67d87dc…`) | W50, 43 features, `ea-encoder-channel` 1.0.0 |
| Edges | `.../encoding_volumes/ea_active/2026_W50/brainwide_ephys_edges_50um.npz` (`a742f620…`) | W50, 1 feature |

All three were built on macOS arm64 (D088) at `main` commit
`1a00673399774c3e0baf795b3e9600bf7338d232` (PR #30), with ibleatools 1.1.0
(`8e4ae31`, PR #29) and iblatlas `b88da5d`. Sources were pulled anonymously from
the public bucket. They passed `just production-release-preflight` and were
published with `tools.s3_publish --apply --transport sdk`.

## Consequences

- The landing view is `rms_ap` on the W50 encoding volume (D105).
- `polarity` and `slowness_s_per_m` carry Berlin with `diverging_center: 0` in
  channels and volumes; Auto shows them on a symmetric range about 0 (D106, D107).

## Production checks

The first promotion attempt stopped at the running-site check, before any
write: `verify-production-site.mjs` ran its region and quantile checks on the
default landing view, which the volume landing (D105) no longer colours by
region. The script now checks that the app lands on the catalog's default
dataset and runs those checks on an explicit channels regional view. The
promotion then passed. After it,
`node web/scripts/verify-production-site.mjs https://electra.iblcore.org`
passed against the live site (all eleven checks; the W50 channels, volumes and
edges load from the catalog), and `just site-compatibility` passes with the
synchronized catalog descriptor. This is automated Chromium evidence only.
