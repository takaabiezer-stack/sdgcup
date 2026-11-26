/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Member,
  WorshipService,
  SermonDocument,
  CalendarEvent,
  Announcement,
  FinancialTransaction,
  GalleryPhoto,
  NotificationItem,
} from '../types';

export const initialMembers: Member[] = [
  {
    id: 'm-1',
    member_code: 'GNR-001',
    name: 'Abiezer Taka, S.Kom',
    phone: '081234567890',
    email: 'abiezer.taka@gmail.com',
    rayon: 'Rayon 2 (Nasaret Pusat)',
    role: 'admin',
    talents: ['Multimedia & IT', 'Pemain Musik / Keyboard', 'Liturgos'],
    birth_date: '2001-04-12',
    gender: 'Laki-laki',
    address: 'Jl. Riumata Timur No. 14, GMIT Nasaret',
    joined_year: 2018,
    status: 'Aktif',
    bio: 'Ketua Pemuda GENARI periode 2024–2027. Terpanggil melayani jemaat melalui pengembangan talenta pemuda dan digitalisasi pelayanan gereja.',
    password: 'admin123'
  },
  {
    id: 'm-2',
    member_code: 'GNR-002',
    name: 'Debora Kase, S.Pd',
    phone: '082198765432',
    email: 'debora.kase@gmail.com',
    rayon: 'Rayon 1 (Bethel)',
    role: 'pengurus',
    talents: ['Liturgos', 'Vokal / Singer', 'Pemandu Acara'],
    birth_date: '2002-08-25',
    gender: 'Perempuan',
    address: 'Kompleks Riumata Atas RT 03/RW 01',
    joined_year: 2019,
    status: 'Aktif',
    bio: 'Sekretaris BPH Pemuda GENARI. Pengajar dan aktif dalam pelayanan paduan suara dan kepanduan pemuda gereja.',
    password: 'pemuda123'
  },
  {
    id: 'm-3',
    member_code: 'GNR-003',
    name: 'Yefta Manu, S.E',
    phone: '081377889900',
    email: 'yefta.manu@gmail.com',
    rayon: 'Rayon 3 (Sion)',
    role: 'pengurus',
    talents: ['Kolektan & Bendahara', 'Gitar Akustik', 'Diakonia'],
    birth_date: '2000-11-03',
    gender: 'Laki-laki',
    address: 'Jl. Pemuda No. 08, Riumata Barat',
    joined_year: 2017,
    status: 'Aktif',
    bio: 'Bendahara Pemuda GENARI. Mengkoordinasikan kas persekutuan, kewirausahaan pemuda, dan bakti sosial diakonia.',
    password: 'pemuda123'
  },
  {
    id: 'm-4',
    member_code: 'GNR-004',
    name: 'Novita Bire, S.Kep',
    phone: '085244556677',
    email: 'novita.bire@gmail.com',
    rayon: 'Rayon 2 (Nasaret Pusat)',
    role: 'pelayan',
    talents: ['Vokal / Singer', 'Penerima Tamu', 'Diakonia Medis'],
    birth_date: '2003-01-19',
    gender: 'Perempuan',
    address: 'Lorong Cendana RT 05, Riumata',
    joined_year: 2020,
    status: 'Aktif',
    bio: 'Koordinator Tim Pujian & Penyembahan Pemuda. Gemar memimpin praise and worship dalam ibadah pemuda.',
    password: 'pemuda123'
  },
  {
    id: 'm-5',
    member_code: 'GNR-005',
    name: 'Daniel Finit',
    phone: '082233445566',
    email: 'daniel.finit@gmail.com',
    rayon: 'Rayon 4 (Maranatha)',
    role: 'pelayan',
    talents: ['Pemusik / Drum & Bass', 'Sound Operator', 'Olahraga'],
    birth_date: '2004-06-30',
    gender: 'Laki-laki',
    address: 'Jl. Riumata Selatan Blok B2',
    joined_year: 2021,
    status: 'Aktif',
    bio: 'Anggota tim musik gereja dan penanggung jawab perlengkapan sound system setiap kebaktian pemuda.',
    password: 'pemuda123'
  },
  {
    id: 'm-6',
    member_code: 'GNR-006',
    name: 'Grace Mella, S.Sos',
    phone: '081255667788',
    email: 'grace.mella@gmail.com',
    rayon: 'Rayon 1 (Bethel)',
    role: 'anggota',
    talents: ['Liturgos', 'Kolektan', 'Dekorasi & Kreatif'],
    birth_date: '2003-09-14',
    gender: 'Perempuan',
    address: 'Jl. Bunga Melati RT 02/RW 01, Riumata',
    joined_year: 2022,
    status: 'Aktif',
    bio: 'Aktif dalam seksi dekorasi hari raya gerejawi dan kegiatan bina generasi muda GMIT.',
    password: 'pemuda123'
  },
  {
    id: 'm-7',
    member_code: 'GNR-007',
    name: 'Samuel Saunoah',
    phone: '081399887766',
    email: 'samuel.saunoah@gmail.com',
    rayon: 'Rayon 3 (Sion)',
    role: 'anggota',
    talents: ['Multimedia & Proyektor', 'Fotografi'],
    birth_date: '2005-02-17',
    gender: 'Laki-laki',
    address: 'Jl. Kenanga No. 12, Nasaret Riumata',
    joined_year: 2023,
    status: 'Aktif',
    bio: 'Mahasiswa dan operator live streaming serta dokumentasi foto kegiatan pemuda.',
    password: 'pemuda123'
  },
  {
    id: 'm-8',
    member_code: 'GNR-008',
    name: 'Kezia Oematan',
    phone: '082166554433',
    email: 'kezia.oematan@gmail.com',
    rayon: 'Rayon 4 (Maranatha)',
    role: 'anggota',
    talents: ['Vokal / Singer', 'Penerima Tamu'],
    birth_date: '2004-12-05',
    gender: 'Perempuan',
    address: 'Kompleks GMIT Maranatha No. 04',
    joined_year: 2022,
    status: 'Aktif',
    bio: 'Penyanyi grup vokal pemuda dan penggiat ibadah padang GMIT.',
    password: 'pemuda123'
  }
];

export const initialServices: WorshipService[] = [
  {
    id: 'srv-1',
    title: 'Kebaktian Pemuda Minggu Ini (Praise & Fellowship)',
    service_type: 'Ibadah Pemuda Minggu',
    date: '2026-11-15',
    time: '17:00 WITA',
    location: 'Gedung Gereja GMIT Nasaret Riumata',
    theme: 'Generasi Yang Berakar dan Berbuah di Dalam Kristus',
    scripture_verse: 'Kolose 2:6-7 & Mazmur 1:1-3',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    liturgy_leader: 'Debora Kase, S.Pd',
    music_team: 'Tim Akustik GENARI (Abiezer & Daniel)',
    roster: [
      { id: 'rst-1', role_name: 'Pelayan Firman (Khotbah)', member_id: 'ext-pdt', member_name: 'Pdt. Mariana Henuk, S.Th', notes: 'Khotbah & Doa Syafaat' },
      { id: 'rst-2', role_name: 'Liturgos', member_id: 'm-2', member_name: 'Debora Kase, S.Pd', notes: 'Memandu tata ibadah' },
      { id: 'rst-3', role_name: 'Pemain Musik / Keyboard', member_id: 'm-1', member_name: 'Abiezer Taka, S.Kom', notes: 'Keyboard & Song Leading' },
      { id: 'rst-4', role_name: 'Singer / Pemandu Lagu', member_id: 'm-4', member_name: 'Novita Bire, S.Kep', notes: 'Praise & Worship' },
      { id: 'rst-5', role_name: 'Singer / Pemandu Lagu', member_id: 'm-8', member_name: 'Kezia Oematan', notes: 'Suara 2 & Alto' },
      { id: 'rst-6', role_name: 'Kolektan', member_id: 'm-3', member_name: 'Yefta Manu, S.E', notes: 'Kolekte & Persembahan Syukur' },
      { id: 'rst-7', role_name: 'Multimedia / Sound', member_id: 'm-7', member_name: 'Samuel Saunoah', notes: 'Slide LCD & Sound System' },
      { id: 'rst-8', role_name: 'Penerima Tamu', member_id: 'm-6', member_name: 'Grace Mella, S.Sos', notes: 'Pintu masuk depan' }
    ],
    notes: 'Dresscode pakaian: Bebas, rapi, bernuansa biru muda atau kain tenun khas Timor.'
  },
  {
    id: 'srv-2',
    title: 'Ibadah Rumah Tangga Pemuda Rayon 1 & 2',
    service_type: 'Ibadah Rayon / Rumah Tangga',
    date: '2026-11-19',
    time: '18:30 WITA',
    location: 'Keluarga Bpk. Taka (Rayon 2 Riumata)',
    theme: 'Menjaga Kekudusan Hidup di Tengah Arus Zaman',
    scripture_verse: '1 Timotius 4:12',
    preacher: 'Vikaris Andreas Lado, S.Th',
    liturgy_leader: 'Grace Mella, S.Sos',
    music_team: 'Gitar Tunggal (Yefta Manu)',
    roster: [
      { id: 'rst-9', role_name: 'Pelayan Firman (Khotbah)', member_id: 'ext-vik', member_name: 'Vikaris Andreas Lado, S.Th' },
      { id: 'rst-10', role_name: 'Liturgos', member_id: 'm-6', member_name: 'Grace Mella, S.Sos' },
      { id: 'rst-11', role_name: 'Pemain Musik / Keyboard', member_id: 'm-3', member_name: 'Yefta Manu, S.E' },
      { id: 'rst-12', role_name: 'Kolektan', member_id: 'm-5', member_name: 'Daniel Finit' }
    ],
    notes: 'Membawa Alkitab dan buku Kidung Jemaat / Nyanyian Jemaat GMIT.'
  },
  {
    id: 'srv-3',
    title: 'Ibadah Padang & Persekutuan Pemuda se-Klasis',
    service_type: 'Ibadah Padang',
    date: '2026-11-28',
    time: '08:00 WITA',
    location: 'Area Hijau Hutan Wisata Riumata',
    theme: 'Harmoni Alam dan Kasih Persaudaraan Yang Rukun',
    scripture_verse: 'Mazmur 133:1-3',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    liturgy_leader: 'Abiezer Taka, S.Kom',
    music_team: 'Full Acoustic Band GENARI',
    roster: [
      { id: 'rst-13', role_name: 'Pelayan Firman (Khotbah)', member_id: 'ext-pdt', member_name: 'Pdt. Mariana Henuk, S.Th' },
      { id: 'rst-14', role_name: 'Liturgos', member_id: 'm-1', member_name: 'Abiezer Taka, S.Kom' },
      { id: 'rst-15', role_name: 'Pemain Musik / Keyboard', member_id: 'm-5', member_name: 'Daniel Finit' },
      { id: 'rst-16', role_name: 'Singer / Pemandu Lagu', member_id: 'm-4', member_name: 'Novita Bire, S.Kep' },
      { id: 'rst-17', role_name: 'Kolektan', member_id: 'm-6', member_name: 'Grace Mella, S.Sos' }
    ],
    notes: 'Dilanjutkan dengan games kebersamaan, bakti pembersihan lingkungan, dan makan siang bersama.'
  }
];

export const initialSermons: SermonDocument[] = [
  {
    id: 'doc-1',
    title: 'Tata Ibadah Pemuda Minggu GMIT: Berakar dan Berbuah di Dalam Kristus',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    date: '2026-11-15',
    category: 'Tata Ibadah GMIT',
    scripture: 'Kolose 2:6-7',
    summary: 'Panduan tata liturgi lengkap kebaktian pemuda gereja GMIT Nasaret Riumata, mulai dari Votum, Nyanyian Mazmur, Pengakuan Dosa, Berita Anugerah, hingga Doa Syafaat.',
    content: `TATA IBADAH PEMUDA GMIT NASARET RIUMATA
TEMA: "Berakar dan Berbuah di Dalam Kristus" (Kolose 2:6-7)

1. PERSIAPAN & SAAT TEDUH (Lilin Ibadah Dinyalakan)
- Panggilan Beribadah oleh Liturgos:
  "Jemaat yang dikasihi Tuhan, kita bersyukur atas rahmat dan penyertaan Allah yang mengumpulkan kita kaum muda GENARI GMIT Nasaret Riumata. Marilah kita bangkit berdiri dan memuji Tuhan..."
- Menyanyi: KJ No. 4 - "Hai Mari Sembah"

2. VOTUM & SALAM
- Pelayan: Pertolongan kita adalah di dalam nama TUHAN yang menjadikan langit dan bumi.
- Jemaat: Amin.
- Pelayan: Kasih karunia dan damai sejahtera dari Allah Bapa kita dan dari Tuhan Yesus Kristus menyertai saudara sekalian.
- Jemaat: Dan menyertaimu juga.

3. PUJIAN BERSAMA & PENGAKUAN DOSA
- Menyanyi: NKB No. 10 - "Dari Kungkungan Duka Kelam"
- Doa Pengakuan Dosa dan Berita Anugerah Allah.

4. PELAYANAN FIRMAN TUHAN
- Doa Epiklese
- Pembacaan Alkitab: Kolose 2:6-7
- Khotbah: "Integritas Kaum Muda GMIT di Era Digital"

5. PERSEMBAHAN SYUKUR & DOA SYAFAAT
- Menyanyi persembahan: PKJ No. 146 - "Bawa Persembahanmu"
- Doa Persembahan dan Doa Syafaat bersama.

6. PENGUTUSAN DAN BERKAT
- Pelayan memberikan berkat Tuhan bagi seluruh jemaat pemuda.
- Amin, Amin, Amin.`,
    file_name: 'Tata_Ibadah_Pemuda_15Nov2026.pdf',
    file_size: '420 KB',
    download_count: 58
  },
  {
    id: 'doc-2',
    title: 'Bahan Khotbah & Renungan: Menjaga Api Pelayanan Tetap Menyala',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    date: '2026-11-08',
    category: 'Bahan Khotbah',
    scripture: 'Roma 12:11 & 2 Timotius 1:6-7',
    summary: 'Refleksi mendalam mengenai tantangan kebosanan rohani dan keletihan pelayanan bagi pemuda gereja di tengah kesibukan kuliah dan pekerjaan.',
    content: `POKOK-POKOK KHOTBAH:
1. Rasul Paulus mengingatkan: "Janganlah hendaknya kerajinanmu kendor, biarlah rohmu menyala-nyala dan layanilah Tuhan."
2. Tiga penyebab api pelayanan meredup:
   a. Kelelahan fisik dan rutinitas tanpa saat teduh pribadi.
   b. Konflik interpersonal atau kekecewaan dalam pelayanan persekutuan.
   c. Pergeseran fokus dari melayani Kristus menjadi mencari pengakuan manusia.
3. Kunci menjaga api Roh Kudus:
   - Bersekutu dalam doa bersama pemuda GENARI.
   - Saling menguatkan antar rayon di GMIT Nasaret Riumata.
   - Menghidupi talenta musik, liturgi, dan kepedulian sosial secara konsisten.`,
    file_name: 'Bahan_Khotbah_Api_Pelayanan_Nov2026.pdf',
    file_size: '315 KB',
    download_count: 74
  },
  {
    id: 'doc-3',
    title: 'Modul Pembinaan Pemuda GMIT: Pemuda Cerdas Mengelola Keuangan & Karir',
    preacher: 'BPH Pemuda GENARI',
    date: '2026-10-24',
    category: 'Renungan Pemuda',
    scripture: 'Amsal 3:9-10 & Amsal 21:5',
    summary: 'Materi workshop kewirausahaan dan literasi finansial Kristen bagi pemuda gereja GMIT Nasaret Riumata.',
    content: `MODUL PEMBINAAN PEMUDA GENARI:
Bab 1: Hak Milik dan Penatalayanan Kristen (Stewardship)
Bab 2: Membedakan Keinginan dan Kebutuhan di Zaman FOMO
Bab 3: Anggaran 50-30-20 untuk Kaum Muda
Bab 4: Persepuluhan, Kolekte, dan Membangun Dana Darurat
Bab 5: Peluang Wirausaha Kreatif Pemuda Riumata (Pertanian, Kerajinan Tenun, Digital Marketing)`,
    file_name: 'Modul_Keuangan_Pemuda_GENARI.pdf',
    file_size: '1.2 MB',
    download_count: 112
  },
  {
    id: 'doc-4',
    title: 'Warta Jemaat & Tata Tertib Pelayan Ibadah GENARI Riumata',
    preacher: 'Badan Pengurus Harian GMIT',
    date: '2026-11-01',
    category: 'Warta & Dokumen',
    scripture: '1 Korintus 14:40',
    summary: 'Panduan tata tertib busana, gladi bersih latihan musik, dan ketepatan waktu bagi seluruh petugas ibadah pemuda.',
    content: `TATA TERTIB PETUGAS PELAYAN IBADAH PEMUDA GENARI:
1. Seluruh petugas (Liturgos, Pemusik, Singers, Kolektan, Multimedia) wajib hadir minimal 45 menit sebelum ibadah dimulai untuk doa bersama di konsistori.
2. Pakaian pelayan: kemeja rapi / atasan sopan berkerah, bawahan kain panjang atau rok di bawah lutut, bersepatu tertutup.
3. Petugas berhalangan hadir wajib memberitahukan BPH selambat-lambatnya H-2 agar pengganti dapat segera dikoordinasikan.`,
    file_name: 'Tata_Tertib_Pelayan_GENARI_2026.pdf',
    file_size: '280 KB',
    download_count: 89
  }
];

export const initialEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Ibadah Pemuda Minggu GENARI',
    date: '2026-11-15',
    start_time: '17:00',
    end_time: '19:00',
    location: 'Gedung Gereja GMIT Nasaret Riumata',
    category: 'Ibadah',
    description: 'Ibadah rutin mingguan pemuda dengan tema Berakar dan Berbuah di dalam Kristus.',
    is_routine: true,
    coordinator: 'Abiezer Taka'
  },
  {
    id: 'evt-2',
    title: 'Latihan Musik & Tim Praise GENARI',
    date: '2026-11-14',
    start_time: '16:30',
    end_time: '18:30',
    location: 'Balkon Musik Gereja GMIT Nasaret',
    category: 'Latihan Musik',
    description: 'Gladi kotor dan pemantapan lagu-lagu pujian untuk kebaktian pemuda minggu besok.',
    is_routine: true,
    coordinator: 'Novita Bire'
  },
  {
    id: 'evt-3',
    title: 'Ibadah Rumah Tangga Rayon 1 & 2',
    date: '2026-11-19',
    start_time: '18:30',
    end_time: '20:30',
    location: 'Rumah Keluarga Bpk. Taka (Rayon 2)',
    category: 'Ibadah',
    description: 'Ibadah persekutuan rumah tangga pemuda di Rayon 1 dan 2.',
    is_routine: false,
    coordinator: 'Debora Kase'
  },
  {
    id: 'evt-4',
    title: 'Rapat Pleno BPH Pemuda Persiapan Natal & Paskah',
    date: '2026-11-21',
    start_time: '19:00',
    end_time: '21:00',
    location: 'Ruang Konsistori GMIT Nasaret Riumata',
    category: 'Rapat Pengurus',
    description: 'Evaluasi program bulanan, laporan kas bendahara, dan pembentukan panitia Natal Pemuda 2026.',
    is_routine: false,
    coordinator: 'Yefta Manu'
  },
  {
    id: 'evt-5',
    title: 'Bakti Lingkungan & Penanaman Pohon Riumata',
    date: '2026-11-22',
    start_time: '07:00',
    end_time: '11:00',
    location: 'Halaman Sekitar Gereja & Mata Air Riumata',
    category: 'Bakti Sosial',
    description: 'Aksi peduli lingkungan jemaat bekerjasama dengan perangkat RT/RW Riumata.',
    is_routine: false,
    coordinator: 'Daniel Finit'
  },
  {
    id: 'evt-6',
    title: 'Ibadah Padang & Persekutuan Alam Terbuka',
    date: '2026-11-28',
    start_time: '08:00',
    end_time: '15:00',
    location: 'Hutan Wisata Riumata',
    category: 'Hari Raya Gerejawi',
    description: 'Ibadah dialam terbuka mempererat tali persaudaraan pemuda se-GMIT Nasaret Riumata.',
    is_routine: false,
    coordinator: 'Abiezer Taka'
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Gladi Resik Ibadah Pemuda Minggu: Wajib Hadir Pukul 16.00 WITA',
    content: 'Diberitahukan kepada seluruh rekan pelayan firman, liturgos, pemusik, singer, operator multimedia, dan kolektan bahwa gladi resik bersama akan dilaksanakan tepat pukul 16.00 WITA sebelum ibadah dimulai. Mohon hadir tepat waktu!',
    date: '2026-11-14',
    category: 'Mendesak',
    author: 'BPH Pemuda GENARI',
    is_pinned: true,
    phone_broadcast_sent: true,
    target_audience: 'Pelayan Ibadah'
  },
  {
    id: 'ann-2',
    title: 'Pendaftaran Usaha Dana Bazar Kue Natal Pemuda Riumata',
    content: 'Seksi Usaha Dana membuka kesempatan bagi rekan pemuda yang ingin menyumbang atau memesan kue kering/snack dalam rangka penggalangan dana kegiatan Natal Pemuda 2026. Hubungi bendahara (Sdr. Yefta Manu).',
    date: '2026-11-10',
    category: 'Umum',
    author: 'Seksi Usaha Dana',
    is_pinned: false,
    phone_broadcast_sent: true,
    target_audience: 'Semua Anggota'
  },
  {
    id: 'ann-3',
    title: 'Aksi Kasih Diakonia: Kunjungan Jemaat Sakit Rayon 3',
    content: 'Pada hari Kamis sore, pengurus dan perwakilan pemuda akan mengadakan doa dan kunjungan kasih bagi oma/opa dan saudara kita yang sedang terbaring sakit di Rayon 3. Yang ingin bergabung silakan berkumpul di pastori gereja.',
    date: '2026-11-05',
    category: 'Pengurus',
    author: 'Koordinator Diakonia',
    is_pinned: false,
    phone_broadcast_sent: false,
    target_audience: 'Semua Anggota'
  }
];

export const initialFinances: FinancialTransaction[] = [
  {
    id: 'fin-1',
    date: '2026-11-01',
    type: 'income',
    category: 'Kolekte Ibadah',
    amount: 1450000,
    description: 'Kolekte Ibadah Pemuda Minggu I November 2026',
    receipt_number: 'KLT-20261101',
    recorded_by: 'Yefta Manu, S.E'
  },
  {
    id: 'fin-2',
    date: '2026-11-03',
    type: 'income',
    category: 'Iuran Bulanan',
    amount: 850000,
    description: 'Iuran wajib anggota Pemuda GENARI Rayon 1 & 2',
    receipt_number: 'IRN-20261103',
    recorded_by: 'Yefta Manu, S.E'
  },
  {
    id: 'fin-3',
    date: '2026-11-05',
    type: 'expense',
    category: 'Operasional & Konsumsi',
    amount: 320000,
    description: 'Konsumsi latihan rutin tim musik dan singers pemuda',
    receipt_number: 'KNS-20261105',
    recorded_by: 'Yefta Manu, S.E'
  },
  {
    id: 'fin-4',
    date: '2026-11-07',
    type: 'income',
    category: 'Usaha Dana / Bazar',
    amount: 2100000,
    description: 'Hasil keuntungan penjualan bazar makanan pemuda di pelataran gereja',
    receipt_number: 'BZR-20261107',
    recorded_by: 'Yefta Manu, S.E'
  },
  {
    id: 'fin-5',
    date: '2026-11-08',
    type: 'expense',
    category: 'Perlengkapan Ibadah',
    amount: 650000,
    description: 'Penggantian kabel mikrofon panggung dan baterai wireless sound system',
    receipt_number: 'PRL-20261108',
    recorded_by: 'Yefta Manu, S.E'
  },
  {
    id: 'fin-6',
    date: '2026-11-09',
    type: 'expense',
    category: 'Diakonia / Sosial',
    amount: 400000,
    description: 'Santunan kasih dan sembako untuk anggota pemuda yang berduka di Rayon 4',
    receipt_number: 'DKN-20261109',
    recorded_by: 'Yefta Manu, S.E'
  }
];

export const initialGallery: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Praise & Worship Pemuda GENARI di Altar GMIT Nasaret',
    category: 'Ibadah & Pujian',
    event_date: '2026-11-08',
    image_url: '/src/assets/images/hero_pemuda_genari_worship_1794290186699.jpg',
    description: 'Momen penuh sukacita saat pemuda-pemudi menaikkan puji-pujian syukur dalam ibadah kebaktian pemuda.',
    photographer: 'Samuel Saunoah'
  },
  {
    id: 'gal-2',
    title: 'Camp Kebersamaan & Penelaahan Alkitab di Alam Terbuka',
    category: 'Retreat & Camp',
    event_date: '2026-10-18',
    image_url: '/src/assets/images/youth_camp_fellowship_1794290186168.jpg',
    description: 'Persekutuan pemuda GMIT Nasaret Riumata berdiskusi firman Tuhan dan mempererat keakraban lintas rayon.',
    photographer: 'Samuel Saunoah'
  },
  {
    id: 'gal-3',
    title: 'Gladi Tim Akustik & Pemain Musik Gereja',
    category: 'Latihan & Kreativitas',
    event_date: '2026-10-25',
    image_url: '/src/assets/images/youth_music_praise_1794290186339.jpg',
    description: 'Dedikasi pemuda dalam mengasah talenta musik untuk kemuliaan nama Tuhan di GMIT Nasaret Riumata.',
    photographer: 'Abiezer Taka'
  },
  {
    id: 'gal-4',
    title: 'Bakti Sosial & Penghijauan Lingkungan Gereja Riumata',
    category: 'Bakti Sosial',
    event_date: '2026-11-02',
    image_url: '/src/assets/images/youth_social_action_1794290186229.jpg',
    description: 'Aksi nyata pemuda gereja menanam pohon pelindung dan membersihkan area desa Riumata.',
    photographer: 'Debora Kase'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Pengingat Tugas Pelayanan',
    message: 'Anda terdaftar bertugas pada Ibadah Pemuda Minggu, 15 November 2026 pukul 17:00 WITA.',
    time_ago: '10 menit yang lalu',
    type: 'roster',
    is_read: false
  },
  {
    id: 'notif-2',
    title: 'Warta Penting dari Pengurus',
    message: 'Gladi resik bersama pelayan ibadah diadakan pukul 16:00 WITA sebelum kebaktian dimulai.',
    time_ago: '2 jam yang lalu',
    type: 'announcement',
    is_read: false
  },
  {
    id: 'notif-3',
    title: 'Laporan Kas Mingguan Diperbarui',
    message: 'Kas pemuda telah diperbarui oleh Bendahara. Saldo bersih saat ini Rp 3.030.000,-.',
    time_ago: '1 hari yang lalu',
    type: 'finance',
    is_read: true
  }
];
