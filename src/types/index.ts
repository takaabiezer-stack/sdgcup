/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'pengurus' | 'pelayan' | 'anggota';

export interface Member {
  id: string;
  member_code: string; // e.g. GNR-001
  name: string;
  phone: string;
  email: string;
  rayon: string; // e.g. 'Rayon 1', 'Rayon 2', 'Rayon 3', 'Rayon 4'
  role: UserRole;
  talents: string[]; // e.g. ['Pemusik / Keyboard', 'Liturgos', 'Vokal / Singer']
  birth_date: string;
  gender: 'Laki-laki' | 'Perempuan';
  address: string;
  joined_year: number;
  status: 'Aktif' | 'Alumni / Pindah' | 'Simpatisan';
  avatar_url?: string;
  bio?: string;
  password?: string;
}

export interface ServiceRosterAssignment {
  id: string;
  role_name: 'Pelayan Firman (Khotbah)' | 'Liturgos' | 'Pemain Musik / Keyboard' | 'Singer / Pemandu Lagu' | 'Kolektan' | 'Multimedia / Sound' | 'Penerima Tamu';
  member_id: string;
  member_name: string;
  notes?: string;
}

export interface WorshipService {
  id: string;
  title: string;
  service_type: 'Ibadah Pemuda Minggu' | 'Ibadah Rayon / Rumah Tangga' | 'Ibadah Padang' | 'Perayaan Hari Raya Gerejawi';
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  location: string;
  theme: string;
  scripture_verse: string;
  preacher: string;
  liturgy_leader: string;
  music_team: string;
  roster: ServiceRosterAssignment[];
  notes?: string;
}

export interface SermonDocument {
  id: string;
  title: string;
  preacher: string;
  date: string;
  category: 'Bahan Khotbah' | 'Tata Ibadah GMIT' | 'Renungan Pemuda' | 'Warta & Dokumen';
  scripture: string;
  summary: string;
  content: string;
  file_name: string;
  file_size: string;
  download_count: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  start_time: string;
  end_time: string;
  location: string;
  category: 'Ibadah' | 'Latihan Musik' | 'Rapat Pengurus' | 'Bakti Sosial' | 'Hari Raya Gerejawi';
  description: string;
  is_routine: boolean;
  coordinator: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Mendesak' | 'Ibadah' | 'Pengurus' | 'Umum';
  author: string;
  is_pinned: boolean;
  phone_broadcast_sent: boolean;
  target_audience: 'Semua Anggota' | 'Hanya Pengurus' | 'Pelayan Ibadah';
}

export interface FinancialTransaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'income' | 'expense';
  category: 'Kolekte Ibadah' | 'Iuran Bulanan' | 'Donasi / Sponsor' | 'Usaha Dana / Bazar' | 'Operasional & Konsumsi' | 'Perlengkapan Ibadah' | 'Diakonia / Sosial' | 'Lainnya';
  amount: number;
  description: string;
  receipt_number: string;
  recorded_by: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Ibadah & Pujian' | 'Retreat & Camp' | 'Bakti Sosial' | 'Latihan & Kreativitas';
  event_date: string;
  image_url: string;
  description: string;
  photographer: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time_ago: string;
  type: 'agenda' | 'roster' | 'announcement' | 'finance';
  is_read: boolean;
  target_role?: string;
}
