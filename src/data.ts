import type { IconKey } from './ui';

export type FloorNumber = 1 | 2 | 3;
export type Category = 'Ruang Kelas' | 'Laboratorium' | 'Administrasi' | 'Fasilitas';

export type GuideStep = { title: string; detail: string };

export type Room = {
  id: string;
  name: string;
  category: Category;
  floor: FloorNumber;
  roomNumber?: string;
  building: string;
  wing: string;
  description: string;
  facilities: string[];
  accessibility: string;
  icon: IconKey;
  tint: string;
  ink: string;
  /** undefined means the room exists, but has no verified navigation data */
  route?: {
    startId: string;
    steps: { title: string; detail: string; icon: IconKey }[];
    transitions: number;
    stepFree: boolean;
  };
  guide?: GuideStep[];
};

export const BUILDING = {
  name: 'Gedung Utama',
  floors: 3,
  rooms: 42,
};

export const START_POINTS = [
  { id: 'lobby', name: 'Lobi Utama', detail: 'Lantai 1 · Pintu masuk utama', icon: 'door-open' as IconKey },
  { id: 'corridor2', name: 'Koridor Lantai 2', detail: 'Dekat tangga sayap timur', icon: 'footprints' as IconKey },
  { id: 'pick', name: 'Pilih dari Peta', detail: 'Tentukan langsung di denah', icon: 'map' as IconKey },
];

export const ROOMS: Room[] = [
  {
    id: 'r201',
    name: 'Ruang Kelas 201',
    category: 'Ruang Kelas',
    floor: 2,
    roomNumber: '201',
    building: 'Gedung Utama',
    wing: 'Sayap Timur',
    description:
      'Ruang kelas untuk perkuliahan reguler Program Studi Teknologi Informasi. Data lokasi ini masih berupa contoh sampai denah resmi gedung diverifikasi.',
    facilities: ['Toilet', 'Lift', 'Musholla', 'Kantin'],
    accessibility: 'Tangga & lift',
    icon: 'door-open',
    tint: '#E8EEF9',
    ink: '#3156A3',
    route: {
      startId: 'lobby',
      transitions: 1,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju koridor utama', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Gunakan tangga menuju Lantai 2', detail: 'Di ujung koridor sayap timur', icon: 'chevrons-up-down' },
        { title: 'Belok kanan, tujuan di ujung koridor', detail: 'Lantai 2 · Sayap timur', icon: 'corner-up-right' },
      ],
    },
    guide: [
      { title: 'Pastikan nomor ruangan sudah sesuai', detail: 'Cocokkan angka 201 pada pintu dengan tujuanmu.' },
      { title: 'Periksa jadwal kelas', detail: 'Jadwal ada di papan pengumuman ruang.' },
      { title: 'Masuk ke ruang kelas', detail: 'Tunggu hingga dosen mempersilakan masuk.' },
    ],
  },
  {
    id: 'r202',
    name: 'Ruang Kelas 202',
    category: 'Ruang Kelas',
    floor: 2,
    roomNumber: '202',
    building: 'Gedung Utama',
    wing: 'Sayap Timur',
    description: 'Ruang kelas reguler. Deskripsi contoh — menunggu data ruangan resmi.',
    facilities: ['Toilet', 'Lift'],
    accessibility: 'Tangga & lift',
    icon: 'door-open',
    tint: '#E8EEF9',
    ink: '#3156A3',
    route: {
      startId: 'lobby',
      transitions: 1,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju koridor utama', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Gunakan tangga menuju Lantai 2', detail: 'Di ujung koridor sayap timur', icon: 'chevrons-up-down' },
        { title: 'Ruang 202 berada di sebelah kiri', detail: 'Lantai 2 · Sayap timur', icon: 'corner-up-left' },
      ],
    },
    guide: [
      { title: 'Pastikan nomor ruangan sudah sesuai', detail: 'Cocokkan angka 202 pada pintu.' },
      { title: 'Periksa jadwal kelas', detail: 'Jadwal ada di papan pengumuman ruang.' },
      { title: 'Masuk ke ruang kelas', detail: 'Tunggu hingga dosen mempersilakan masuk.' },
    ],
  },
  {
    id: 'labj',
    name: 'Laboratorium Jaringan',
    category: 'Laboratorium',
    floor: 2,
    roomNumber: 'Lab 2A',
    building: 'Gedung Utama',
    wing: 'Sayap Barat',
    description: 'Laboratorium jaringan komputer. Deskripsi contoh untuk prototipe.',
    facilities: ['Toilet', 'Lift'],
    accessibility: 'Lift tersedia',
    icon: 'flask-conical',
    tint: '#E6F7FA',
    ink: '#1F8C9B',
    route: {
      startId: 'lobby',
      transitions: 1,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju koridor utama', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Gunakan lift menuju Lantai 2', detail: 'Lift berada di sayap barat', icon: 'arrow-up-down' },
        { title: 'Laboratorium ada di sebelah kanan', detail: 'Lantai 2 · Sayap barat', icon: 'corner-up-right' },
      ],
    },
    guide: [
      { title: 'Cek jadwal praktikum', detail: 'Pastikan sesi laboratorium sesuai jadwal.' },
      { title: 'Siapkan kartu praktikum', detail: 'Diperlukan untuk masuk ke laboratorium.' },
      { title: 'Tunggu asisten laboratorium', detail: 'Asisten akan membuka ruangan.' },
    ],
  },
  {
    id: 'lab3',
    name: 'Laboratorium Komputer 3',
    category: 'Laboratorium',
    floor: 3,
    roomNumber: 'Lab 3',
    building: 'Gedung Utama',
    wing: 'Sayap Barat',
    description: 'Laboratorium komputer. Deskripsi contoh untuk prototipe.',
    facilities: ['Toilet', 'Lift', 'Kantin'],
    accessibility: 'Lift tersedia',
    icon: 'monitor',
    tint: '#E6F7FA',
    ink: '#1F8C9B',
    route: {
      startId: 'lobby',
      transitions: 2,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju koridor utama', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Gunakan lift menuju Lantai 3', detail: 'Lift berada di sayap barat', icon: 'arrow-up-down' },
        { title: 'Laboratorium ada di ujung koridor', detail: 'Lantai 3 · Sayap barat', icon: 'corner-up-right' },
      ],
    },
    guide: [
      { title: 'Cek jadwal praktikum', detail: 'Pastikan sesi laboratorium sesuai jadwal.' },
      { title: 'Siapkan kartu praktikum', detail: 'Diperlukan untuk masuk ke laboratorium.' },
      { title: 'Tunggu asisten laboratorium', detail: 'Asisten akan membuka ruangan.' },
    ],
  },
  {
    id: 'admin',
    name: 'Ruang Administrasi',
    category: 'Administrasi',
    floor: 1,
    roomNumber: 'A-01',
    building: 'Gedung Utama',
    wing: 'Sayap Barat',
    description:
      'Layanan administrasi akademik dan keuangan. Deskripsi contoh — prosedur resmi perlu diverifikasi.',
    facilities: ['Toilet', 'Lift', 'Kursi tunggu'],
    accessibility: 'Akses datar dari lobi',
    icon: 'briefcase',
    tint: '#FDF4E7',
    ink: '#E9A23B',
    route: {
      startId: 'lobby',
      transitions: 0,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju sayap barat', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Administrasi ada di sebelah kiri', detail: 'Lantai 1 · Dekat lobi', icon: 'corner-up-left' },
      ],
    },
    guide: [
      { title: 'Siapkan dokumen yang diperlukan', detail: 'KTM, fotokopi KTP, dan berkas pendukung.' },
      { title: 'Ambil nomor antrean', detail: 'Ambil nomor di mesin dekat pintu masuk.' },
      { title: 'Datangi meja pelayanan', detail: 'Tunggu nomor dipanggil, lalu menuju meja.' },
      { title: 'Ikuti arahan petugas', detail: 'Lengkapi berkas jika ada kekurangan.' },
    ],
  },
  {
    id: 'lib',
    name: 'Perpustakaan',
    category: 'Fasilitas',
    floor: 1,
    roomNumber: 'P-01',
    building: 'Gedung Utama',
    wing: 'Sayap Timur',
    description: 'Perpustakaan kampus. Deskripsi contoh untuk prototipe.',
    facilities: ['Toilet', 'Lift', 'Ruang baca'],
    accessibility: 'Akses datar dari lobi',
    icon: 'book-open',
    tint: '#E7F7F0',
    ink: '#16A36A',
    route: {
      startId: 'lobby',
      transitions: 0,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju sayap timur', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Perpustakaan ada di ujung koridor', detail: 'Lantai 1 · Sayap timur', icon: 'corner-up-right' },
      ],
    },
    guide: [
      { title: 'Titipkan tas di loker', detail: 'Loker tersedia di dekat pintu masuk.' },
      { title: 'Scan kartu anggota', detail: 'Gunakan KTM di pintu masuk perpustakaan.' },
      { title: 'Cari koleksi melalui katalog', detail: 'Katalog tersedia di meja sirkulasi.' },
    ],
  },
  {
    id: 'canteen',
    name: 'Kantin Kampus',
    category: 'Fasilitas',
    floor: 1,
    building: 'Gedung Utama',
    wing: 'Sayap Utara',
    description: 'Area makan bersama. Deskripsi contoh untuk prototipe.',
    facilities: ['Toilet', 'Tempat duduk', 'Musala'],
    accessibility: 'Akses datar dari lobi',
    icon: 'coffee',
    tint: '#E7F7F0',
    ink: '#16A36A',
    route: {
      startId: 'lobby',
      transitions: 0,
      stepFree: true,
      steps: [
        { title: 'Berjalan lurus menuju sayap utara', detail: 'Lantai 1 · 1 segmen', icon: 'arrow-right' },
        { title: 'Kantin berada di sebelah kiri', detail: 'Lantai 1 · Sayap utara', icon: 'corner-up-left' },
      ],
    },
    guide: [
      { title: 'Pilih penyedia makanan', detail: 'Beberapa tenant menerima pembayaran digital.' },
      { title: 'Ambil nomor pesanan', detail: 'Simpan nomor sampai pesanan dipanggil.' },
      { title: 'Kembalikan nampan', detail: 'Letakkan nampan di rak yang tersedia.' },
    ],
  },
  {
    id: 'rapat305',
    name: 'Ruang Rapat 305',
    category: 'Fasilitas',
    floor: 3,
    roomNumber: '305',
    building: 'Gedung Utama',
    wing: 'Sayap Barat',
    description:
      'Ruang rapat lantai 3. Data denah lantai ini belum lengkap sehingga rute belum dapat ditampilkan.',
    facilities: ['Toilet', 'Lift'],
    accessibility: 'Belum diverifikasi',
    icon: 'presentation',
    tint: '#EEF0F5',
    ink: '#667085',
    guide: [
      { title: 'Konfirmasi jadwal rapat', detail: 'Hubungi penyelenggara sebelum berangkat.' },
      { title: 'Hubungi admin gedung', detail: 'Lantai 3 belum memiliki data navigasi.' },
    ],
  },
];

export const roomById = (id: string): Room | undefined => ROOMS.find((r) => r.id === id);

export const searchRooms = (query: string): Room[] => {
  const q = query.trim().toLowerCase();
  if (!q) return ROOMS;
  return ROOMS.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      (r.roomNumber ?? '').toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q),
  );
};

export const CATEGORY_CARDS: { label: Category | 'Fasilitas Umum'; count: number; icon: IconKey; tint: string; ink: string }[] = [
  { label: 'Ruang Kelas', count: 18, icon: 'door-open', tint: '#E8EEF9', ink: '#3156A3' },
  { label: 'Laboratorium', count: 9, icon: 'flask-conical', tint: '#E6F7FA', ink: '#1F8C9B' },
  { label: 'Administrasi', count: 6, icon: 'briefcase', tint: '#FDF4E7', ink: '#E9A23B' },
  { label: 'Fasilitas Umum', count: 9, icon: 'coffee', tint: '#E7F7F0', ink: '#16A36A' },
];

export const QUICK_CATEGORIES: { label: string; icon: IconKey; tint: string; ink: string }[] = [
  { label: 'Ruang Kelas', icon: 'door-open', tint: '#E8EEF9', ink: '#3156A3' },
  { label: 'Laboratorium', icon: 'flask-conical', tint: '#E6F7FA', ink: '#1F8C9B' },
  { label: 'Administrasi', icon: 'briefcase', tint: '#FDF4E7', ink: '#E9A23B' },
  { label: 'Fasilitas', icon: 'coffee', tint: '#E7F7F0', ink: '#16A36A' },
  { label: 'Lainnya', icon: 'plus', tint: '#EEF0F5', ink: '#667085' },
];

export type Segment = [number, number, number, number];

/** Route overlays in percent of the plan box, per floor. */
export const ROUTE_SEGMENTS: Record<number, Segment[]> = {
  1: [
    [10, 44.5, 42, 2.6],
    [14, 18, 2.6, 27],
    [14, 18, 22, 2.6],
  ],
  2: [
    [10, 44.5, 32, 2.6],
    [14, 18, 2.6, 27],
    [14, 18, 22, 2.6],
  ],
  3: [
    [10, 44.5, 32, 2.6],
    [14, 18, 2.6, 27],
  ],
};

export const PLAN_ROOMS: Record<number, { label: string; x: number; y: number; w: number; h: number; tone?: string }[]> = {
  1: [
    { label: 'Lobi', x: 4, y: 6, w: 20, h: 32, tone: 'accent' },
    { label: 'Admin', x: 26, y: 6, w: 15, h: 32, tone: 'warm' },
    { label: 'Perpus', x: 58, y: 6, w: 16, h: 32, tone: 'green' },
    { label: 'Kantin', x: 76, y: 6, w: 20, h: 32 },
    { label: 'Toilet', x: 4, y: 52, w: 20, h: 38 },
    { label: 'Musala', x: 26, y: 52, w: 15, h: 38 },
    { label: '105', x: 58, y: 52, w: 16, h: 38 },
    { label: '102', x: 76, y: 52, w: 20, h: 38 },
  ],
  2: [
    { label: '201', x: 4, y: 6, w: 20, h: 32, tone: 'target' },
    { label: '202', x: 26, y: 6, w: 15, h: 32, tone: 'targetSoft' },
    { label: '203', x: 58, y: 6, w: 16, h: 32, tone: 'targetSoft' },
    { label: '204', x: 76, y: 6, w: 20, h: 32, tone: 'targetSoft' },
    { label: 'Lab Jaringan', x: 4, y: 52, w: 20, h: 38 },
    { label: 'Lab Multimedia', x: 26, y: 52, w: 15, h: 38 },
    { label: '205', x: 58, y: 52, w: 16, h: 38 },
    { label: '206', x: 76, y: 52, w: 20, h: 38 },
  ],
  3: [
    { label: 'Lab Komputer 3', x: 4, y: 6, w: 20, h: 32, tone: 'accent' },
    { label: '301', x: 26, y: 6, w: 15, h: 32 },
    { label: '302', x: 58, y: 6, w: 16, h: 32 },
    { label: '303', x: 76, y: 6, w: 20, h: 32 },
    { label: 'Ruang Rapat 305', x: 4, y: 52, w: 20, h: 38, tone: 'missing' },
    { label: '306', x: 26, y: 52, w: 15, h: 38 },
    { label: '307', x: 58, y: 52, w: 16, h: 38 },
    { label: '308', x: 76, y: 52, w: 20, h: 38 },
  ],
};
