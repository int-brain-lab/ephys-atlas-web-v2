from copy import deepcopy
import json
from pathlib import Path

import pytest

from ibl_ephys_atlas_publish.catalog_transition import validate_catalog_transition
from ibl_ephys_atlas_publish.errors import ValidationError
from test_catalog import _config, retirement_record


@pytest.mark.parametrize("kind", ["projects", "datasets", "releases", "editions"])
def test_each_discovery_identity_is_protected(kind):
    previous = _config()
    candidate = deepcopy(previous)
    if kind in {"projects", "datasets"}:
        candidate[kind] = []
    elif kind == "releases":
        candidate["datasets"][0][kind] = []
    else:
        candidate["projects"][0][kind] = []
    with pytest.raises(ValidationError, match="explicit retirement"):
        validate_catalog_transition(previous, candidate)
    record = retirement_record(previous, candidate)
    assert validate_catalog_transition(previous, candidate, record)["removed"] == record["removed"]


@pytest.mark.parametrize("change", ["stale", "missing", "extra", "reason", "decision", "unsupported"])
def test_retirement_is_exact_and_cannot_be_reused(change):
    previous, candidate = _config(), _config(edition=False)
    record = retirement_record(previous, candidate)
    if change == "stale": record["baseline_sha256"] = "0" * 64
    if change == "missing": record["removed"]["editions"] = []
    if change == "extra": record["removed"]["datasets"] = ["other"]
    if change in {"reason", "decision"}: record[change] = " "
    if change == "unsupported": record["allow_all"] = True
    with pytest.raises(ValidationError, match="exact baseline"):
        validate_catalog_transition(previous, candidate, record)
    valid = retirement_record(previous, candidate)
    with pytest.raises(ValidationError):
        validate_catalog_transition(candidate, candidate, valid)


def test_first_publication_and_additive_updates_need_no_retirement():
    previous = _config(edition=False)
    assert not any(validate_catalog_transition(None, previous)["removed"].values())
    result = validate_catalog_transition(previous, _config())
    assert result["added"]["editions"] == ["p/e"]
    assert not any(result["removed"].values())


def test_new_default_release_preserves_historical_discovery():
    previous = _config(edition=False)
    candidate = deepcopy(previous)
    candidate["datasets"][0]["default_release"] = "r2"
    candidate["datasets"][0]["releases"].append({"release_id": "r2", "label": "New"})
    result = validate_catalog_transition(previous, candidate)
    assert result["added"]["releases"] == ["d/r2"]
    assert not any(result["removed"].values())


def test_w50_promotion_only_adds_to_the_live_production_catalog():
    root = Path(__file__).resolve().parents[2]
    # The live catalog (W42/W46 plus the restored Brain-Wide Map) is the baseline; D107 only adds W50.
    previous = json.loads((root / "data/deployment/dependencies/846025d8a526a8683a3eba58a94c2e9c89a2ca3c3602134a0b511dae03b5f6a3.json").read_bytes())
    candidate = json.loads((root / "data/deployment/initial-curator.json").read_bytes())
    result = validate_catalog_transition(previous, candidate)
    assert result["added"]["releases"] == [
        "ephys_atlas_channels/2026_W50-ibl-review-20261212-v1",
        "ephys_atlas_edges/2026_W50-edges-ibl-review-20261212-v1",
        "ephys_atlas_volumes/2026_W50-ibl-review-20261212-v1",
    ]
    assert result["added"]["editions"] == ["ephys-atlas/ibl-review-20261212-v6"]
    assert not result["added"]["projects"] and not result["added"]["datasets"]
    assert not any(result["removed"].values())
