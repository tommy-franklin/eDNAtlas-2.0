"""Count public sample keys and distinct sample–species assay records."""
import concurrent.futures as futures
import json
from pathlib import Path
import re
import time
from urllib.parse import urlencode
from urllib.request import urlopen

def get(url, **params):
    for attempt in range(3):
        try:
            with urlopen(url + "?" + urlencode({"f":"json", **params}), timeout=35) as response:
                data = json.load(response)
            if "error" in data:
                raise RuntimeError(data["error"])
            return data
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)

explore = Path(__file__).resolve().parents[1] / "explore.html"
sources = dict(re.findall(r'key: "(west|east)",[\s\S]*?url: "([^"]+/MapServer)"', explore.read_text(encoding="utf-8")))
if set(sources) != {"west", "east"}:
    raise RuntimeError("Could not find both public sample services in explore.html.")
species = set()
layers = []
with futures.ThreadPoolExecutor(max_workers=4) as pool:
    metadata = list(pool.map(get, sources.values()))
for source, tree in zip(sources, metadata):
    by_id = {item["id"]: item for item in tree["layers"]}
    for item in by_id.values():
        if item["type"] != "Feature Layer":
            continue
        name = item["name"]
        if re.search(r"samples collected off the eDNAtlas 1-km grid|sampling sites spaced at 1-km intervals", name, re.I):
            layers.append((source, item["id"]))
            continue
        parent = by_id.get(item.get("parentLayerId"), {}).get("name", "")
        matches = re.findall(r"\(([A-Z][A-Z0-9]{1,5})\)", parent) or re.findall(r"\(([A-Z][A-Z0-9]{1,5})\)", name)
        prefix = re.match(r"^([A-Z][A-Z0-9]{1,5})\s*[:—-]", parent)
        if matches or prefix:
            species.add(matches[-1] if matches else prefix[1])

def page_tasks(layer):
    source, layer_id = layer
    url = f"{sources[source]}/{layer_id}"
    meta = get(url)
    info = get(url + "/query", where="1=1", returnCountOnly="true")
    codes = sorted(species & {field["name"] for field in meta["fields"]})
    print(source, layer_id, info["count"], len(codes), flush=True)
    size = min(meta.get("maxRecordCount", 1000), 1000)
    return [(source, layer_id, url + "/query", codes, offset, min(size, info["count"]-offset))
            for offset in range(0, info["count"], size)]

def page(task):
    source, layer_id, url, codes, offset, size = task
    data = get(url, where="1=1", returnGeometry="false", orderByFields="OBJECTID",
               outFields=",".join(["OBJECTID","ID_Tag","eDNA_ID",*codes]),
               resultOffset=offset, resultRecordCount=size)
    assert len(data["features"]) == size, (source, layer_id, offset, size, len(data["features"]))
    return source, layer_id, codes, data["features"]

def clean(value):
    text = "" if value is None else str(value).strip()
    return "" if text.lower() in ("null", "none", "<null>") else text

assays = {}
samples = set()
rows = 0
with futures.ThreadPoolExecutor(max_workers=5) as pool:
    tasks = [task for group in pool.map(page_tasks, layers) for task in group]
    for source, layer_id, codes, features in pool.map(page, tasks):
        for feature in features:
            props = feature["attributes"]
            sample = (source, clean(props.get("ID_Tag")) or clean(props.get("eDNA_ID")) or f"{layer_id}:{props['OBJECTID']}")
            samples.add(sample)
            rows += 1
            for code in codes:
                status = clean(props.get(code)).upper()
                if status in {"Y","N","IP"}:
                    assays.setdefault((sample,code),set()).add(status)
summary = dict(samples=len(samples), service_rows=rows, analyses=len(assays),
               completed=sum(bool(statuses & {"Y","N"}) for statuses in assays.values()),
               pending_only=sum(statuses == {"IP"} for statuses in assays.values()),
               species=len({code for _,code in assays}), configured_species=len(species))
print(json.dumps(summary, indent=2))
