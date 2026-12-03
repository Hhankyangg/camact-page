"""Export the public task index and audited counts. Uses only the standard library."""

import argparse
import csv
import json
from collections import Counter
from pathlib import Path


# Display names and order follow Table 1 of the paper.
CATEGORIES = {
    "S1": ("Direct photo sharing", "Share and communicate"),
    "S2": ("Contextual reply", "Share and communicate"),
    "S3": ("Photo publishing", "Share and communicate"),
    "S4": ("Cross-event storytelling", "Share and communicate"),
    "C1": ("Album organization", "Curate and organize"),
    "C2": ("Experience archiving", "Curate and organize"),
    "P1": ("Preparation", "Plan and coordinate"),
    "P2": ("Scheduling", "Plan and coordinate"),
    "P3": ("Service planning", "Plan and coordinate"),
}
ALIASES = {"A3": "S3", "A4": "S4"}
SETTINGS = {
    "single_turn": "Single-turn",
    "users_history": "History-dependent",
    "multi_turn": "Multi-turn",
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def count_images(album):
    manifest = read_json(album / "memory_manifest.json")
    directory = album / manifest["source_directories"]["images"]
    files = {p.name for p in directory.iterdir() if p.is_file()}
    with (album / "metadata.csv").open(encoding="utf-8-sig", newline="") as stream:
        names = [row["image"] for row in csv.DictReader(stream)]
    if len(names) != len(files) or set(names) != files:
        raise ValueError(f"Album metadata and original files disagree in {album.name}")
    return len(files)


def write_data(path, variable, value):
    payload = json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False)
    path.write_text(f"window.{variable} = {payload};\n", encoding="utf-8")


def export(root, output):
    manifest = read_json(root / "benchmark_manifest.json")
    with (root / manifest["task_index"]).open(encoding="utf-8") as stream:
        rows = [json.loads(line) for line in stream if line.strip()]
    ids = {row["task_id"] for row in rows}
    if len(ids) != len(rows) or len(rows) != manifest["task_count"]:
        raise ValueError("Task IDs must be unique and match the release task count")

    records = []
    checks = 0
    albums = set()
    counts = Counter()
    settings = Counter()
    for row in rows:
        code = ALIASES.get(row["taxonomy_code"], row["taxonomy_code"])
        category, _ = CATEGORIES[code]
        interaction = SETTINGS[row["task_type"]]
        config = (root / row["task_path"]).with_name("evaluator_config.json")
        rubric = read_json(config)["rubric_scoring"]["checks"]
        if len(rubric) != row["rubric_check_count"] or not row["prompt"].strip():
            raise ValueError(f"Invalid rubric count or missing request for {row['task_id']}")
        checks += len(rubric)
        counts[category] += 1
        settings[interaction] += 1
        albums.add(root / row["memory_path"])
        records.append({
            "task_id": row["task_id"],
            "category": category,
            "interaction_type": interaction,
            "user_request": row["prompt"],
        })

    user_ids = {r["user_id"] for r in rows}
    if user_ids != set(manifest["user_instances"]) or checks != manifest["rubric_check_count"]:
        raise ValueError("User IDs or total rubric count differ from the release manifest")
    declared = {SETTINGS[k]: v for k, v in manifest["interaction_distribution"].items()}
    if settings != declared:
        raise ValueError("Interaction counts differ from the release manifest")
    stats = {
        "users": len(user_ids), "albums": len(albums),
        "images": sum(count_images(album) for album in albums),
        "tasks": len(records), "checks": checks,
        "settings": [{"label": s, "count": settings[s]} for s in SETTINGS.values()],
        "categories": [
            {"name": name, "group": group, "count": counts[name]}
            for name, group in CATEGORIES.values()
        ],
    }
    output.mkdir(parents=True, exist_ok=True)
    write_data(output / "tasks.js", "CamActTasks", records)
    write_data(output / "benchmark.js", "CamActBenchmark", stats)
    print(f"{len(records)} tasks, {stats['albums']} albums, {stats['images']:,} photos, {checks:,} rubric checks")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("benchmark", type=Path, help="Root of the downloaded benchmark")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "data")
    args = parser.parse_args()
    export(args.benchmark, args.output)
