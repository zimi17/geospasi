export const LENSA = {
  dasar: {
    id: 'dasar',
    label: 'Dasar',
    icon: '🗺',
    color: '#94a3b8',
    layers: [
      { id: 'batas-desa', file: 'data_optimized/Batas_Kelurahan_Desa.geojson', type: 'line', paint: { 'line-color': '#64748b', 'line-width': 1 }, popup: ['nama','kecamatan'] },
      { id: 'batas-kecamatan', file: 'data_optimized/Batas_Kecamatan.geojson', type: 'line', paint: { 'line-color': '#475569', 'line-width': 2 }, popup: ['nama'] },
      { id: 'batas-kabupaten', file: 'data_optimized/Batas_Kabupaten_Kota.geojson', type: 'line', paint: { 'line-color': '#1e293b', 'line-width': 3 }, popup: ['nama'] },
    ]
  },
  'tata-ruang': {
    id: 'tata-ruang',
    label: 'Tata Ruang',
    icon: '🏗',
    color: '#22c55e',
    layers: [
      { id: 'pola-ruang', file: 'data_optimized/Pola_Ruang_Kabupaten_Serang.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'fungsi'], ['Lindung'], '#16a34a', ['Budidaya'], '#eab308', '#64748b'] }, popup: ['nama','fungsi'] },
      { id: 'pola-ruang-outline', file: 'data_optimized/Pola_Ruang_Kabupaten_Serang.geojson', type: 'line', paint: { 'line-color': '#166534', 'line-width': 0.5 }, popup: [] },
      { id: 'pariwisata', file: 'data_optimized/Rencana_Kawasan_Pariwisata.geojson', type: 'fill', paint: { 'fill-color': '#ec4899', 'fill-opacity': 0.4 }, popup: ['nama'] },
      { id: 'kawasan-hutan', file: 'data_optimized/Kawasan_Hutan_SK.geojson', type: 'fill', paint: { 'fill-color': '#15803d', 'fill-opacity': 0.4 }, popup: ['nama'] },
    ]
  },
  risiko: {
    id: 'risiko',
    label: 'Risiko',
    icon: '⚠',
    color: '#ef4444',
    layers: [
      { id: 'banjir', file: 'data_optimized/BAHAYA_BANJIR.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
      { id: 'banjir-bandang', file: 'data_optimized/BAHAYA_BANJIR_BANDANG.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
      { id: 'tanah-longsor', file: 'data_optimized/Bahaya_Tanah_Longsor.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
      { id: 'gempa', file: 'data_optimized/BAHAYA_GEMPA_BUMI.geojson', type: 'fill', paint: { 'fill-opacity': 0.4, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
      { id: 'tsunami', file: 'data_optimized/Bahaya_Tsunami.geojson', type: 'fill', paint: { 'fill-opacity': 0.4, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
      { id: 'lokasi-banjir', file: 'data_optimized/Lokasi_Banjir_2022.geojson', type: 'circle', paint: { 'circle-color': '#dc2626', 'circle-radius': 6, 'circle-opacity': 0.8 }, popup: ['kecamatan','desa'] },
      { id: 'rawan-bencana', file: 'data_optimized/Daerah_Rawan_Bencana.geojson', type: 'fill', paint: { 'fill-opacity': 0.3, 'fill-color': '#dc2626' }, popup: ['jenis','tingkat'] },
      { id: 'kebakaran', file: 'data_optimized/Bahaya_Kebakaran_Hutan.geojson', type: 'fill', paint: { 'fill-opacity': 0.4, 'fill-color': ['match', ['get', 'tingkat'], ['Tinggi'], '#dc2626', ['Sedang'], '#f97316', ['Rendah'], '#fde047', '#64748b'] }, popup: ['tingkat'] },
    ]
  },
  infra: {
    id: 'infra',
    label: 'Infrastruktur',
    icon: '🛣',
    color: '#f59e0b',
    layers: [
      { id: 'jalan-kab', file: 'data_optimized/Jalan_Kabupaten_Serang.geojson', type: 'line', paint: { 'line-color': '#f59e0b', 'line-width': 2 }, popup: ['nama','kondisi'] },
      { id: 'jalan-prov', file: 'data_optimized/Jalan_Provinsi_Banten.geojson', type: 'line', paint: { 'line-color': '#d97706', 'line-width': 2.5 }, popup: ['nama'] },
      { id: 'kondisi-jalan', file: 'data_optimized/KONDISI_JALAN_2025.geojson', type: 'line', paint: { 'line-color': ['match', ['get', 'kondisi'], ['Baik'], '#22c55e', ['Sedang'], '#f59e0b', ['Rusak'], '#ef4444', '#94a3b8'], 'line-width': 3 }, popup: ['nama','kondisi'] },
      { id: 'jembatan', file: 'data_optimized/JEMBATAN_PROVINSI_BANTEN_2024_UPDATE.geojson', type: 'circle', paint: { 'circle-color': '#f59e0b', 'circle-radius': 5 }, popup: ['nama','kondisi'] },
      { id: 'jaringan-jalan', file: 'data_optimized/Rencana_Jaringan_Jalan.geojson', type: 'line', paint: { 'line-color': '#fbbf24', 'line-width': 1.5, 'line-dasharray': [3,2] }, popup: ['nama'] },
    ]
  },
  fisik: {
    id: 'fisik',
    label: 'Fisik',
    icon: '⛰',
    color: '#8b5cf6',
    layers: [
      { id: 'kelerengan', file: 'data_optimized/Kelerengan.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'kelas'], ['Datar'], '#22c55e', ['Landai'], '#eab308', ['Curam'], '#f97316', ['Sangat Curam'], '#dc2626', '#64748b'] }, popup: ['kelas'] },
      { id: 'penggunaan-lahan', file: 'data_optimized/Penggunaan_Lahan.geojson', type: 'fill', paint: { 'fill-opacity': 0.4, 'fill-color': ['match', ['get', 'nama'], ['Hutan'], '#15803d', ['Sawah'], '#eab308', ['Permukiman'], '#a855f7', ['Industri'], '#dc2626', '#64748b'] }, popup: ['nama'] },
      { id: 'das', file: 'data_optimized/Daerah_Aliran_Sungai.geojson', type: 'fill', paint: { 'fill-color': '#0ea5e9', 'fill-opacity': 0.3 }, popup: ['nama'] },
      { id: 'kesesuaian-permukiman', file: 'data_optimized/Kesesuaian_Lahan_Permukiman.geojson', type: 'fill', paint: { 'fill-opacity': 0.5, 'fill-color': ['match', ['get', 'tingkat'], ['Sesuai'], '#22c55e', ['Kurang Sesuai'], '#eab308', ['Tidak Sesuai'], '#dc2626', '#64748b'] }, popup: ['tingkat'] },
    ]
  },
  ekonomi: {
    id: 'ekonomi',
    label: 'Ekonomi',
    icon: '💰',
    color: '#0ea5e9',
    layers: [
      { id: 'hotel-desa', file: 'data_optimized/ekonomi.geojson', type: 'fill', paint: { 'fill-opacity': 0.6, 'fill-color': ['step', ['get', 'hotel'], '#e0f2fe', 1, '#7dd3fc', 5, '#38bdf8', 15, '#0284c7', 50, '#0c4a6e'] }, popup: ['desa','hotel','penginapan','menara'] },
      { id: 'hotel-desa-outline', file: 'data_optimized/ekonomi.geojson', type: 'line', paint: { 'line-color': '#64748b', 'line-width': 0.5 }, popup: [] },
    ]
  },
  demografi: {
    id: 'demografi',
    label: 'Demografi',
    icon: '👥',
    color: '#a855f7',
    layers: [
      { id: 'penduduk-kec', file: 'data_optimized/demografi.geojson', type: 'fill', paint: { 'fill-opacity': 0.6, 'fill-color': ['step', ['get', 'penduduk'], '#faf5ff', 50000, '#d8b4fe', 100000, '#a855f7', 150000, '#7c3aed', 200000, '#581c87'] }, popup: ['kecamatan','penduduk','laki','perempuan'] },
      { id: 'penduduk-kec-outline', file: 'data_optimized/demografi.geojson', type: 'line', paint: { 'line-color': '#64748b', 'line-width': 1.5 }, popup: [] },
    ]
  }
};

export const LEGENDA = {
  'tata-ruang': [
    { label: 'Kawasan Lindung', color: '#16a34a' },
    { label: 'Kawasan Budidaya', color: '#eab308' },
    { label: 'Kawasan Pariwisata', color: '#ec4899' },
    { label: 'Kawasan Hutan', color: '#15803d' },
  ],
  risiko: [
    { label: 'Tingkat Tinggi', color: '#dc2626' },
    { label: 'Tingkat Sedang', color: '#f97316' },
    { label: 'Tingkat Rendah', color: '#fde047' },
    { label: 'Lokasi Banjir', color: '#dc2626' },
  ],
  infra: [
    { label: 'Jalan Kabupaten', color: '#f59e0b' },
    { label: 'Jalan Provinsi', color: '#d97706' },
    { label: 'Jalan Baik', color: '#22c55e' },
    { label: 'Jalan Rusak', color: '#ef4444' },
    { label: 'Jembatan', color: '#f59e0b' },
  ],
  fisik: [
    { label: 'Datar', color: '#22c55e' },
    { label: 'Landai', color: '#eab308' },
    { label: 'Curam', color: '#f97316' },
    { label: 'Sangat Curam', color: '#dc2626' },
    { label: 'Sawah', color: '#eab308' },
    { label: 'Hutan', color: '#15803d' },
  ],
  ekonomi: [
    { label: 'Tidak ada hotel', color: '#e0f2fe' },
    { label: '1–4 hotel', color: '#7dd3fc' },
    { label: '5–14 hotel', color: '#38bdf8' },
    { label: '15–49 hotel', color: '#0284c7' },
    { label: '50+ hotel', color: '#0c4a6e' },
  ],
  demografi: [
    { label: '< 50.000 jiwa', color: '#faf5ff' },
    { label: '50–100 ribu', color: '#d8b4fe' },
    { label: '100–150 ribu', color: '#a855f7' },
    { label: '150–200 ribu', color: '#7c3aed' },
    { label: '200+ ribu', color: '#581c87' },
  ],
};
