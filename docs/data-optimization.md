# Data Optimization — Geospasi

## Kenapa GeoJSON Besar Menjadi Masalah

MapLibre GL JS memuat GeoJSON utuh ke memori browser. File besar
berdampak langsung pada:

| Dampak | Penyebab |
|---|---|
| **First load lambat** | download 10-50MB sebelum map muncul |
| **Scroll lag** | browser render ulang ulang setiap frame |
| **Memory tinggi** | 50MB GeoJSON → ~200-300MB heap JavaScript |
| **Mobile crash** | device 4GB RAM tidak kuat parse 30MB+ |
| **Koneksi lambat** | tidak semua pengguna punya internet cepat |

**Target:** Setiap file GeoJSON <5MB ideal, <10MB acceptable.
Di atas itu perlu optimasi atau konversi ke tiles.

## Strategi Optimasi Bertahap

### Fase 1: Conservative Simplify (SEKARANG)

Pipeline:
1. **Shapely simplify** — buang titik redundant pada garis lurus
2. **Rounding** — koordinat dari 10+ digit → 5 digit
3. **Property filter** — buang kolom yang tidak dipakai di popup/legend

Cocok untuk:
- Batas administrasi (desa, kecamatan, kabupaten)
- Poligon dengan tepi lurus (jalan, sungai)
- Layer choropleth (ekonomi, demografi)

### Fase 2: Aggressive Simplify (MENDATANG)

- Tolerance lebih besar (0.002-0.005)
- Untuk layer non-administratif (geologi, tanah, lereng)
- Risiko: batas antar kategori jadi kurang presisi

### Fase 3: PMTiles / Vector Tiles (MASA DEPAN)

- Konversi GeoJSON besar ke PMTiles via tippecanoe
- Hanya render tile yang terlihat
- Setup lebih kompleks (butuh GitHub Actions build)
- Cocok untuk: dataset >50MB yang sering diakses

## Kapan Pakai Simplify

| Skenario | Simplify? |
|---|---|
| Batas desa (zoom 10-15) | ✅ Ya, tolerance 0.001 |
| Batas kecamatan (zoom 10-13) | ✅ Ya |
| Garis pantai (zoom 8-12) | ✅ Ya, tolerance 0.005 |
| Jalan kabupaten (zoom 12-15) | ✅ Ya |
| Layer choropleth | ✅ Ya, gunakan tolerance 0.001 |
| Geologi detail (zoom 14+) | ⚠️ Test dulu |
| Titik/lokasi (POI) | ❌ Tidak perlu |
| Data sensus per blok | ❌ Tidak perlu |

## Kapan Pakai PMTiles

- Dataset >50MB setelah simplify
- Layer yang perlu zoom sampai level 16+
- Pengguna dengan koneksi lambat
- Dataset yang sering berubah (update boundary tiap tahun)

## Risiko Kehilangan Presisi

Simplify mengurangi jumlah vertex. Efeknya:

| Tolerance | Setara Jarak | Dampak |
|---|---|---|
| 0.0001 | ~11m | Sangat presisi, hampir tidak terlihat |
| 0.001 | ~111m | Batas desa masih akurat di zoom 12+ |
| 0.005 | ~555m | Hanya untuk garis pantai / skala kecil |
| 0.01 | ~1.1km | Hanya untuk peta provinsi |

**Rekomendasi:** Jangan simplify batas desa dengan tolerance
>0.001 agar tidak kehilangan bentuk desa yang kecil.

## Cara Menjalankan Script

```bash
# Optimasi file tunggal
python3 scripts/optimize_geojson.py \
  data/Batas_Kelurahan_Desa.geojson \
  data_optimized/Batas_Kelurahan_Desa.geojson \
  --tolerance 0.001 --precision 5 --whitelist nama,kecamatan

# Garis pantai (tolerance lebih longgar)
python3 scripts/optimize_geojson.py \
  data/Garis_Pantai.geojson \
  data_optimized/Garis_Pantai.geojson \
  --tolerance 0.005 --precision 5

# Layer ekonomi (konservatif, semua properti dipertahankan)
python3 scripts/optimize_geojson.py \
  data/ekonomi.geojson \
  data_optimized/ekonomi.geojson \
  --tolerance 0.001 --precision 5 \
  --whitelist desa,kecamatan,hotel,penginapan,menara

# Batch semua file 46 file
for f in examples/geoserang/data/*.geojson; do
  name=$(basename "$f")
  python3 scripts/optimize_geojson.py \
    "$f" "examples/geoserang/data_optimized/$name" \
    --tolerance 0.001 --precision 5
done
```

## Verifikasi

```bash
# Cek validitas JSON semua file optimized
for f in examples/geoserang/data_optimized/*.geojson; do
  python3 -c "import json; json.load(open('$f'))" && echo "OK: $f"
done

# Bandingkan ukuran
python3 scripts/report_geojson_size.py
```

## Catatan

- Tidak ada data asli yang diubah
- File optimized disimpan di `data_optimized/`
- Config alternatif: `config.optimized.js` (arahan ke `data_optimized/`)
- Semua file tetap valid GeoJSON FeatureCollection
- 2 dari 1315 fitur sudah invalid di sumber asli (sliver polygon),
  tidak disebabkan oleh simplify
