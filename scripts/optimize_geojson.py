from __future__ import annotations

import json
import os
import sys
from argparse import ArgumentParser, Namespace

from shapely.geometry import mapping, shape
from shapely.geometry.base import BaseGeometry


def human_size(mb: float) -> str:
    if mb < 1:
        return f"{mb * 1024:.0f} KB"
    return f"{mb:.1f} MB"


def geo_type(geom: dict | None) -> str:
    if not geom:
        return "Unknown"
    t = geom["type"]
    if t.startswith("Multi"):
        return t
    return t


def simplify_geom(geom: dict | None, tolerance: float) -> dict | None:
    if not geom:
        return None
    try:
        s: BaseGeometry = shape(geom)
        simplified = s.simplify(tolerance, preserve_topology=True)
        return mapping(simplified)
    except Exception:
        return geom


def round_coords(geom: dict | None, ndigits: int) -> dict | None:
    """Rekursif bulatkan koordinat di geometry GeoJSON."""
    if not geom:
        return None

    def _walk(obj):
        if isinstance(obj, list):
            if obj and isinstance(obj[0], (int, float)):
                return [round(v, ndigits) for v in obj]
            return [_walk(v) for v in obj]
        return obj

    return _walk(geom)


def filter_props(properties: dict, whitelist: set[str] | None) -> dict:
    if whitelist is None:
        return properties
    return {k: v for k, v in properties.items() if k in whitelist and v is not None}


def detect_geo_types(features: list[dict]) -> set[str]:
    types: set[str] = set()
    for f in features:
        gt = f.get("geometry", {}).get("type", "")
        if gt.startswith("Multi"):
            types.add(gt)
        else:
            types.add(gt)
    return types


def run(args: Namespace) -> None:
    src = os.path.abspath(args.input)
    if not os.path.isfile(src):
        print(f"ERROR: File tidak ditemukan: {src}", file=sys.stderr)
        sys.exit(1)

    dst = os.path.abspath(args.output)
    dst_dir = os.path.dirname(dst)
    if dst_dir and not os.path.isdir(dst_dir):
        os.makedirs(dst_dir, exist_ok=True)

    # Baca
    with open(src) as f:
        data = json.load(f)

    if data.get("type") != "FeatureCollection":
        print("ERROR: Hanya FeatureCollection yang didukung.", file=sys.stderr)
        sys.exit(1)

    features = data.get("features", [])
    orig_count = len(features)
    print(f"  Input  : {os.path.basename(src)}")
    print(f"  Fitur  : {orig_count}")
    print(f"  Tipe   : {', '.join(sorted(detect_geo_types(features)))}")

    orig_size = os.path.getsize(src)
    print(f"  Ukuran : {human_size(orig_size / (1024 * 1024))}")

    tolerance = args.tolerance
    precision = args.precision
    whitelist: set[str] | None = set(args.whitelist.split(",")) if args.whitelist else None

    simplified_count = 0
    kept_geoms = 0
    for feat in features:
        g = feat.get("geometry")
        if g:
            kept_geoms += 1
            if tolerance > 0:
                sg = simplify_geom(g, tolerance)
                if sg is not g:
                    simplified_count += 1
                feat["geometry"] = sg

            if precision >= 0:
                feat["geometry"] = round_coords(feat["geometry"], precision)

        if whitelist is not None:
            feat["properties"] = filter_props(feat["properties"], whitelist)

    # Hitung ukuran baru
    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    new_size = len(encoded)

    # Tulis
    with open(dst, "wb") as f:
        f.write(encoded)

    # Validasi
    with open(dst) as f:
        try:
            valid = json.load(f)
            valid_feat = len(valid.get("features", []))
            valid_ok = valid.get("type") == "FeatureCollection"
        except Exception:
            valid_ok = False
            valid_feat = 0

    reduction = ((orig_size - new_size) / orig_size * 100) if orig_size else 0

    print("\n  Hasil")
    print(f"  Output : {os.path.basename(dst)}")
    print(f"  Ukuran : {human_size(new_size / (1024 * 1024))}")
    print(f"  Turun  : {reduction:.1f}%")
    print(f"  Fitur  : {valid_feat}")
    print(f"  Valid  : {'YA' if valid_ok else 'TIDAK'}")

    if tolerance > 0:
        print(f"  Simplify: tolerance={tolerance}, {simplified_count}/{kept_geoms} geometri diubah")
    if precision >= 0:
        print(f"  Presisi : {precision} digit desimal")
    if whitelist is not None:
        print(f"  Props  : {len(whitelist)} field dipertahankan")

    return {
        "orig_size_mb": round(orig_size / (1024 * 1024), 2),
        "new_size_mb": round(new_size / (1024 * 1024), 2),
        "reduction_pct": round(reduction, 1),
        "orig_features": orig_count,
        "new_features": valid_feat,
        "tolerance": tolerance,
        "precision": precision,
    }


def main() -> None:
    parser = ArgumentParser(
        description="Optimasi GeoJSON untuk performa web — simplify, round, filter props"
    )
    parser.add_argument("input", help="Path ke file GeoJSON input")
    parser.add_argument("output", help="Path ke file GeoJSON output")
    parser.add_argument(
        "--tolerance",
        type=float,
        default=0.001,
        help="Simplify tolerance dalam derajat (0 = skip simplify)",
    )
    parser.add_argument(
        "--precision",
        type=int,
        default=5,
        help="Digit desimal koordinat (-1 = skip rounding)",
    )
    parser.add_argument(
        "--whitelist",
        help="Properti yang dipertahankan (dipisah koma). Contoh: 'nama,kecamatan'",
    )
    args = parser.parse_args()
    run(args)


if __name__ == "__main__":
    main()
